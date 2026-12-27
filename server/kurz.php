<?php
/*
  Mathespiele: Kurzlinks über den eigenen YOURLS-Server, einmal eingerichtet für alle Geräte und Personen (PHP 7.4 oder neuer)
  · Adresse und Signatur liegen nur auf diesem Server (daten/yourls.php) und werden nie an den Browser geschickt.
  · Einrichten und löschen geht nur mit Passwort. Mitgeliefert: server/passwort.php (falls vorhanden), sonst gilt das Passwort,
    das beim ersten Einrichten vergeben wird (daten/passwort.php). Vergessen? daten/passwort.php löschen.
  · Kurzlinks anlegen dürfen alle, die ein Spiel öffnen, aber nur für Links auf diese Spiele und höchstens TAG_MAX neue am Tag.
*/
declare(strict_types=1);
const TAG_MAX = 200;
const ORDNER = __DIR__ . '/daten';
const SPERRE = "<?php exit; ?>\n";      // erste Zeile jeder Datei: ein direkter Aufruf im Browser zeigt nichts
ini_set('display_errors', '0'); date_default_timezone_set('Europe/Berlin');
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Content-Type-Options: nosniff');
function raus(array $a, int $c = 200): void { http_response_code($c); echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE); exit; }
function fehler(string $t, int $c = 400): void { raus(['ok' => false, 'fehler' => $t], $c); }

/* ---------- Dateien ---------- */
function entpacke(string $x): array { $j = json_decode(substr($x, strlen(SPERRE)), true); return is_array($j) ? $j : []; }
function lies(string $n): array { $x = @file_get_contents(ORDNER . "/$n.php"); return is_string($x) ? entpacke($x) : []; }
function aendere(string $n, callable $f): void {      // gesperrt lesen, ändern, schreiben
  if (!is_dir(ORDNER)) @mkdir(ORDNER, 0755, true);
  if (is_dir(ORDNER) && !is_file(ORDNER . '/.htaccess')) @file_put_contents(ORDNER . '/.htaccess', "Require all denied\n");
  $h = @fopen(ORDNER . "/$n.php", 'c+'); if (!$h) fehler('Der Ordner server/daten braucht Schreibrechte.', 500);
  flock($h, LOCK_EX); $neu = SPERRE . json_encode($f(entpacke((string) stream_get_contents($h))), JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_INVALID_UTF8_SUBSTITUTE);
  rewind($h); $ok = fwrite($h, $neu) === strlen($neu) && ftruncate($h, strlen($neu)); fflush($h); flock($h, LOCK_UN); fclose($h);
  if (!$ok) fehler('Speichern nicht möglich.', 500);
}
function hash_passwort(): string { $e = (string) (lies('passwort')['hash'] ?? ''); return $e !== '' ? $e : (is_file(__DIR__ . '/passwort.php') ? (string) (require __DIR__ . '/passwort.php') : ''); }

/* ---------- YOURLS ---------- */
function yourls(array $z, array $p): array {
  $daten = http_build_query(['signature' => $z['sig'], 'format' => 'json'] + $p); $x = false; $code = 0;
  if (function_exists('curl_init')) {
    $c = curl_init($z['api']);
    curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $daten, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 12, CURLOPT_CONNECTTIMEOUT => 6, CURLOPT_PROTOCOLS => CURLPROTO_HTTP | CURLPROTO_HTTPS]);
    $x = curl_exec($c); $code = (int) curl_getinfo($c, CURLINFO_RESPONSE_CODE);
  } elseif (ini_get('allow_url_fopen')) {
    $x = @file_get_contents($z['api'], false, stream_context_create(['http' => ['method' => 'POST', 'header' => 'Content-Type: application/x-www-form-urlencoded', 'content' => $daten, 'timeout' => 12, 'ignore_errors' => true, 'follow_location' => 0]]));
  } else fehler('Dein Webspace erlaubt keine Anfragen an andere Server (cURL fehlt).', 500);
  if (!is_string($x)) fehler('Der YOURLS-Server antwortet nicht. Prüfe die Adresse.', 502);
  if ($code >= 300 && $code < 400) fehler('Die Adresse leitet weiter. Trage die endgültige Adresse ein (oft https statt http oder mit/ohne www).', 502);
  $j = json_decode($x, true); if (!is_array($j)) fehler('Unter dieser Adresse antwortet keine YOURLS-API.', 502);
  return $j;
}
/* dieselben Kürzel wie bisher: Präfix, Spielname, fester Fingerabdruck des langen Links */
function fingerabdruck(string $s): string { $h = 0x811c9dc5; for ($i = 0, $n = strlen($s); $i < $n; $i++) $h = (($h ^ ord($s[$i])) * 0x01000193) & 0xffffffff; return substr(str_pad(base_convert((string) $h, 10, 36), 6, '0', STR_PAD_LEFT), -6); }
function host(string $h): string { return preg_replace('/^www\./', '', strtolower($h)); }

$z = lies('yourls'); $an = !empty($z['api']) && !empty($z['sig']); $hash = hash_passwort();
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') raus(['ok' => true, 'an' => $an, 'passwort' => $hash !== '', 'prefix' => $z['prefix'] ?? 'ms-', 'tage' => $z['tage'] ?? 0]);
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fehler('Nur POST', 405);
$d = json_decode((string) file_get_contents('php://input', false, null, 0, 8000), true); if (!is_array($d)) fehler('Ungültige Daten');
$t = function (string $n, int $max) use ($d): string { return is_string($d[$n] ?? null) ? substr(trim($d[$n]), 0, $max) : ''; };
$a = $t('a', 20);

if ($a === 'setzen' || $a === 'loeschen') {
  $pw = is_string($d['pw'] ?? null) ? $d['pw'] : '';
  if ($hash === '') { if ($a === 'loeschen' || strlen($pw) < 8 || strlen($pw) > 72) fehler('Vergib ein Passwort mit 8 bis 72 Zeichen. Damit änderst du später den Zugang.'); }
  else {
    $frei = false;                                      // höchstens 10 Fehlversuche in 15 Minuten
    aendere('versuche', function (array $v) use (&$frei): array { $v = array_values(array_filter($v, function ($x) { return $x > time() - 900; })); if ($frei = count($v) < 10) $v[] = time(); return $v; });
    if (!$frei) fehler('Zu viele Fehlversuche. Bitte warte 15 Minuten.', 429);
    if (!password_verify($pw, $hash)) fehler('Das Passwort stimmt nicht.', 403);
    aendere('versuche', function (): array { return []; });
  }
  if ($a === 'loeschen') { aendere('yourls', function (): array { return []; }); raus(['ok' => true]); }
  $neu = ['api' => $t('api', 300) ?: (string) ($z['api'] ?? ''), 'sig' => $t('sig', 200) ?: (string) ($z['sig'] ?? ''), 'tage' => max(0, min(3650, (int) $t('tage', 6)))];
  $neu['prefix'] = substr((string) preg_replace('/[^a-z0-9-]/', '', strtolower($t('prefix', 40))), 0, 20) ?: 'ms-';
  if (!preg_match('~^https?://[^\s/]+/\S*$~i', $neu['api'])) fehler('Die Adresse muss mit https:// beginnen und auf yourls-api.php enden.');
  if ($neu['sig'] === '') fehler('Trage die Signatur ein.');
  $r = yourls($neu, ['action' => 'db-stats']);          // erst testen, dann speichern
  if (!isset($r['db-stats'])) fehler('YOURLS hat den Zugang abgelehnt. Prüfe die Signatur. Gespeichert wurde nichts.', 502);
  aendere('yourls', function () use ($neu): array { return $neu; });
  if ($hash === '') aendere('passwort', function () use ($pw): array { return ['hash' => password_hash($pw, PASSWORD_BCRYPT)]; });
  raus(['ok' => true, 'links' => (int) ($r['db-stats']['total_links'] ?? 0)]);
}

if ($a !== 'neu') fehler('Unbekannte Aktion', 404);
if (!$an) fehler('Kurzlinks sind noch nicht eingerichtet.', 409);
$url = $t('url', 3000); $u = parse_url($url) ?: [];
$hier = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? ''), 2)), '/') . '/';
if (!preg_match('~^https?://[\x21-\x7e]+$~i', $url) || preg_match('/["<>\\\\]/', $url) || isset($u['user']) || isset($u['fragment'])
  || host(($u['host'] ?? '') . (isset($u['port']) ? ':' . $u['port'] : '')) !== host((string) ($_SERVER['HTTP_HOST'] ?? ''))
  || !preg_match('~^' . preg_quote($hier, '~') . 'spiele/[a-z0-9-]+/(index\.html)?$~D', rawurldecode($u['path'] ?? ''))) fehler('Kurzlinks gibt es nur für die Spiele unter der Adresse, die gerade geöffnet ist.', 403);

$spiel = trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($t('spiel', 40))), '-') ?: 'spiel';
$kw = $z['prefix'] . $spiel . '-' . fingerabdruck($url); $da = $z['links'][$kw] ?? null;
if (is_array($da) && $da['u'] === $url && (empty($da['ab']) || $da['ab'] > time() + 3600)) raus(['ok' => true, 's' => $da['s'], 'ab' => $da['ab'] ?? 0]);
$frei = false;
aendere('anzahl', function (array $v) use (&$frei): array { $h = date('Y-m-d'); $n = ($v['tag'] ?? '') === $h ? (int) $v['n'] : 0; if ($frei = $n < TAG_MAX) $n++; return ['tag' => $h, 'n' => $n]; });
if (!$frei) fehler('Heute wurden schon sehr viele Kurzlinks angelegt. Nimm den normalen Link oder versuche es morgen wieder.', 429);

$r = yourls($z, ['action' => 'shorturl', 'url' => $url, 'keyword' => $kw, 'title' => strip_tags($t('titel', 200))]); $s = '';
if (!empty($r['shorturl']) && (($r['status'] ?? '') === 'success' || ($r['code'] ?? '') === 'error:url')) $s = (string) $r['shorturl'];
elseif (($r['code'] ?? '') === 'error:keyword') {
  $x = yourls($z, ['action' => 'expand', 'shorturl' => $kw]);
  if (($x['longurl'] ?? '') === $url && !empty($x['shorturl'])) $s = (string) $x['shorturl']; else fehler("Das Kürzel „{$kw}“ ist schon für eine andere Adresse vergeben.", 409);
}
if (!preg_match('~^https?://\S+$~i', $s)) fehler('YOURLS meldet: ' . (is_string($r['message'] ?? null) ? strip_tags($r['message']) : 'unbekannter Fehler'), 502);
$ab = 0; $hinweis = '';
if ($z['tage'] > 0) {
  $x = yourls($z, ['action' => 'expiry', 'shorturl' => $kw, 'expiry' => 'clock', 'age' => (string) $z['tage'], 'ageMod' => 'day', 'postx' => $url]);
  if ((int) ($x['statusCode'] ?? 0) === 200 || ($x['status'] ?? '') === 'success' || !empty($x['expiry']) || ($x['message'] ?? '') === 'success') $ab = time() + $z['tage'] * 86400;
  else $hinweis = 'Das Ablaufdatum wurde nicht gesetzt. Ist das Plugin „Expiry“ in YOURLS aktiv?';
}
aendere('yourls', function (array $y) use ($kw, $url, $s, $ab): array { if (empty($y['api'])) return $y; $y['links'][$kw] = ['u' => $url, 's' => $s, 'ab' => $ab]; if (count($y['links']) > 1000) $y['links'] = array_slice($y['links'], -1000, null, true); return $y; });
raus(['ok' => true, 's' => $s, 'ab' => $ab, 'hinweis' => $hinweis]);
