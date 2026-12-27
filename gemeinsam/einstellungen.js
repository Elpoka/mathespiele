/*
  Mathespiele – gemeinsame Einstellungen
  · Auswahl von Aufgabenarten und Schwierigkeit
  · Einstellungen aus dem Link lesen (?arten=…&stufe=…&fest=1)
  · Dialog „Link & QR-Code für Schüler“
  Braucht: aufgaben.js (MS) und qrcode.min.js, optional kurzlinks.js (MSK)
*/
"use strict";
const ME = {
  ALLE: ['mul','div','pow','plaw','root','mix','neg'],

  /* Auswahlfelder in ein Element schreiben */
  renderAuswahl(el, cfg){
    const cats = cfg.cats || ['mul','div','plaw'], level = cfg.level || 2;
    el.innerHTML =
      `<fieldset><legend>Aufgabenarten</legend><div class="chips">` +
      ME.ALLE.map(k=>`<label><input type="checkbox" name="cat" value="${k}"${cats.includes(k)?' checked':''}> <span>${MS.CAT_LABELS[k]}</span></label>`).join('') +
      `</div></fieldset><fieldset><legend>Schwierigkeit</legend><div class="chips">` +
      [1,2,3].map(l=>`<label><input type="radio" name="lvl" value="${l}"${l===level?' checked':''}> ${MS.LVL_NAMES[l]}</label>`).join('') +
      `</div></fieldset>`;
  },
  readAuswahl(){
    return {
      cats:[...document.querySelectorAll('input[name=cat]:checked')].map(i=>i.value),
      level:+((document.querySelector('input[name=lvl]:checked')||{}).value||2)
    };
  },

  /* Einstellungen aus dem Link; null, wenn keine gültigen Aufgabenarten darin stehen */
  fromUrl(){
    const q = new URLSearchParams(location.search);
    if(!q.has('arten')) return null;
    const cats = q.get('arten').split(',').filter(k=>ME.ALLE.includes(k));
    if(!cats.length) return null;
    const level = [1,2,3].includes(+q.get('stufe')) ? +q.get('stufe') : 2;
    return {cats, level, fest:q.get('fest')==='1', q};
  },
  summary(cfg){ return `${cfg.cats.map(k=>MS.CAT_NAMES[k]).join(', ')} · ${MS.LVL_NAMES[cfg.level]}`; },

  load(key){ try{ return JSON.parse(localStorage.getItem(key)||'null'); }catch(e){ return null; } },
  save(key,v){ try{ localStorage.setItem(key,JSON.stringify(v)); }catch(e){} },

  /* ---------- QR-Code ---------- */
  drawQr(canvas,text,px){
    const qr = qrcode(0,'M'); qr.addData(text); qr.make();
    const n = qr.getModuleCount(), m = 4, size = (n+2*m)*px;
    canvas.width = canvas.height = size;
    const g = canvas.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,size,size); g.fillStyle='#000';
    for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(qr.isDark(r,c)) g.fillRect((c+m)*px,(r+m)*px,px,px);
  },

  /* ---------- Dialog „Link & QR-Code für Schüler“ ----------
     opt.params()   → URLSearchParams mit den Einstellungen (ohne „fest“)
     opt.summary()  → Text, was die Schüler bekommen
     opt.check()    → Fehlermeldung oder ''
     opt.noLock     → kein Haken „sperren“ (Link ist ohnehin fest)
     opt.spiel      → Name des Spiels (für Kurzlink-Kürzel und -Titel)
     Kurzlinks (YOURLS) gibt es, wenn sie auf dem Server oder auf diesem Gerät eingerichtet sind (kurzlinks.js). */
  teilen(opt){
    let d = document.getElementById('meShare');
    if(!d){
      const st = document.createElement('style');
      st.textContent = `.me-mode{display:flex;gap:6px;margin:-4px 0 10px}.me-mode button{flex:1;background:var(--panel2);color:var(--text);border:2px solid transparent;border-radius:10px;padding:8px}
        .me-mode button[aria-pressed=true]{border-color:var(--ok);font-weight:800}.me-kstat{font-size:.88rem;color:var(--muted);margin:-4px 0 12px;min-height:1.2em}
        .me-kstat a{color:var(--muted)}.me-kstat.bad{color:var(--bad)}.me-kstat button{margin-left:8px;background:var(--panel2);color:var(--text);border:none;border-radius:8px;padding:4px 10px}`;
      document.head.appendChild(st);
      d = document.createElement('div'); d.id='meShare'; d.className='modal hidden';
      d.innerHTML = `<div class="card">
        <h2>🔗 Link &amp; QR-Code für Schüler</h2>
        <p>Wer diesen Link öffnet, spielt mit genau diesen Einstellungen:<br><b id="meSum"></b></p>
        <label class="f" for="meBase">Adresse des Spiels</label>
        <input type="text" id="meBase" spellcheck="false" placeholder="https://elpoka.github.io/mathespiele/spiele/…/">
        <div class="err" id="meWarn"></div>
        <div class="chips" id="meLockRow" style="margin:4px 0 12px"><label><input type="checkbox" id="meLock" checked> Einstellungen für Schüler sperren (nur Namen änderbar)</label></div>
        <div class="me-mode" id="meMode" hidden role="group" aria-label="Welcher Link im QR-Code?"><button id="meM0" aria-pressed="false">Normaler Link</button><button id="meM1" aria-pressed="true">Kurzlink</button></div>
        <div class="linkrow"><input type="text" id="meUrl" readonly><button class="btn sec" id="meCopy">Kopieren</button></div>
        <div class="me-kstat" id="meKStat"></div>
        <div class="qrbox"><canvas id="meQr" width="10" height="10"></canvas></div>
        <div class="actions"><button class="btn sec" id="mePng">QR-Code als Bild speichern</button><button class="btn sec" id="meBig">Groß anzeigen (Beamer)</button><button class="btn" id="meClose">Fertig</button></div>
      </div>`;
      document.body.appendChild(d);
      const big = document.createElement('div'); big.id='meQrBig'; big.className='modal hidden qrbig';
      big.innerHTML = `<div class="qrbigcard"><canvas id="meQrBigC" width="10" height="10"></canvas><div id="meQrBigT"></div><small>Klicken oder tippen zum Schließen</small></div>`;
      document.body.appendChild(big);
      const $ = id=>document.getElementById(id);
      big.addEventListener('click',()=>big.classList.add('hidden'));
      $('meClose').addEventListener('click',()=>d.classList.add('hidden'));
      let tb=null;
      $('meBase').addEventListener('input',()=>{ clearTimeout(tb); tb=setTimeout(()=>ME._update(),700); ME._update(true); });
      $('meLock').addEventListener('change',()=>ME._update());
      $('meM0').addEventListener('click',()=>{ ME._kurz=false; ME._update(); });
      $('meM1').addEventListener('click',()=>{ ME._kurz=true; ME._update(); });
      $('meCopy').addEventListener('click',async()=>{
        const u=$('meUrl').value; if(!u) return;
        try{ await navigator.clipboard.writeText(u); }catch(e){ $('meUrl').select(); document.execCommand('copy'); }
        $('meCopy').textContent='Kopiert ✓'; setTimeout(()=>$('meCopy').textContent='Kopieren',1500);
      });
      $('mePng').addEventListener('click',()=>{
        const u=$('meUrl').value; if(!u) return;
        const cv=document.createElement('canvas'); ME.drawQr(cv,u,16);
        const a=document.createElement('a'); a.download=(ME._opt.dateiname||'mathespiel')+(ME._shown==='kurz'?'-kurzlink':'')+'-qr.png'; a.href=cv.toDataURL('image/png'); a.click();
      });
      $('meBig').addEventListener('click',()=>{
        const u=$('meUrl').value; if(!u) return;
        ME.drawQr($('meQrBigC'),u,12); $('meQrBigT').textContent=u; big.classList.remove('hidden');
      });
    }
    ME._opt = opt; ME._kurz = true;
    document.getElementById('meLockRow').style.display = opt.noLock ? 'none' : '';
    const base = document.getElementById('meBase');
    if(!base.value){
      let b=null; try{ b=localStorage.getItem('mathespiele-base-'+location.pathname); }catch(e){}
      base.value = b || (location.protocol.startsWith('http') ? location.origin+location.pathname : '');
    }
    const mitK = typeof MSK!=='undefined';
    ME._update(mitK);
    d.classList.remove('hidden');
    if(mitK) MSK.lade().then(()=>ME._update());
  },
  /* langen Link bauen, Kurzlink suchen oder anlegen, Anzeige und QR-Code aktualisieren */
  _update(tippend){
    const $ = id=>document.getElementById(id), opt = ME._opt;
    const base = $('meBase').value.trim(), err = opt.check ? opt.check() : '';
    $('meSum').textContent = opt.summary();
    let warn = err;
    if(!warn && !base) warn='Bitte die Adresse eintragen, unter der das Spiel erreichbar ist.';
    else if(!warn && !/^https?:\/\//i.test(base)) warn='Die Adresse muss mit http:// oder https:// beginnen – sonst können die Schüler sie nicht öffnen.';
    $('meWarn').textContent = warn;
    let url='';
    if(!warn){
      const q = opt.params(); if(!opt.noLock && $('meLock').checked) q.set('fest','1');
      url = base.split('?')[0].split('#')[0]+'?'+q.toString().replace(/%2C/g,',');
      try{ localStorage.setItem('mathespiele-base-'+location.pathname, base); }catch(e){}
    }
    ME._long = url;
    // ---- Kurzlink ----
    const ks = $('meKStat'); ks.className='me-kstat'; ks.innerHTML='';
    let shown = url; ME._shown = 'lang';
    const haveK = typeof MSK!=='undefined';
    const entry = haveK && url ? MSK.get(url) : null;
    $('meMode').hidden = !entry;
    if(entry){
      if(ME._kurz){ shown = entry.s; ME._shown = 'kurz'; }
      $('meM0').setAttribute('aria-pressed', String(!ME._kurz)); $('meM1').setAttribute('aria-pressed', String(!!ME._kurz));
      ks.textContent = ME._kurz ? `Langer Link: ${url}` : `Kurzlink: ${entry.s}`;
      if(entry.ab) ks.textContent += ` · Kurzlink gültig bis ${new Date(entry.ab).toLocaleDateString('de-DE')}, danach leitet er auf den langen Link um`;
      if(entry.abFehler){ ks.textContent += ' · '+entry.abFehler; }
    }else if(haveK && url && MSK.ready()){
      if(tippend){ ks.textContent='…'; }
      else if(ME._pending!==url){
        ME._pending = url; ks.textContent='✂️ Kurzlink wird angelegt …';
        MSK.create(opt.spiel||opt.dateiname||'spiel', url, 'Mathespiele: '+(opt.spiel||'')+' – '+opt.summary())
          .then(()=>{ ME._pending=null; if(ME._long===url) ME._update(); })
          .catch(e=>{ ME._pending=null; if(ME._long!==url) return;
            ks.className='me-kstat bad'; ks.textContent='Kurzlink nicht angelegt: '+e.message+' ';
            const b=document.createElement('button'); b.textContent='Erneut versuchen'; b.onclick=()=>ME._update(); ks.appendChild(b); });
      }else ks.textContent='✂️ Kurzlink wird angelegt …';
    }else if(haveK && url){
      const pfad = opt.einstellungen || '../../einstellungen.html';
      ks.innerHTML = `Kürzer? Mit einem eigenen YOURLS-Server gibt es Kurzlinks: <a href="${pfad}" target="_blank" rel="noopener">einrichten</a>`;
    }
    $('meUrl').value = shown;
    if(shown) ME.drawQr($('meQr'),shown,8);
    $('meQr').style.visibility = shown ? 'visible' : 'hidden';
    ['meCopy','mePng','meBig'].forEach(id=>$(id).disabled=!shown);
  },

  /* ---------- kleine Töne ohne Dateien ---------- */
  _ac:null,
  ton(type,an=true){
    if(!an) return;
    try{
      ME._ac = ME._ac || new (window.AudioContext||window.webkitAudioContext)();
      const AC = ME._ac;
      const seq = {ok:[[660,.08],[880,.12]], bad:[[200,.3]], warn:[[880,.09],[0,.06],[880,.09]],
                   win:[[523,.12],[659,.12],[784,.12],[1047,.4]], pull:[[440,.06],[550,.08]], crash:[[300,.15],[200,.2],[120,.4]]}[type];
      let t = AC.currentTime;
      for(const [f,dur] of seq){
        if(!f){ t+=dur; continue; }
        const o=AC.createOscillator(), g=AC.createGain();
        o.type = (type==='bad'||type==='crash') ? 'sawtooth' : 'triangle'; o.frequency.value=f;
        g.gain.setValueAtTime(.14,t); g.gain.exponentialRampToValueAtTime(.001,t+dur);
        o.connect(g).connect(AC.destination); o.start(t); o.stop(t+dur); t+=dur;
      }
    }catch(e){}
  }
};
