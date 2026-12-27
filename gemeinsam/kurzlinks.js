/*
  Mathespiele – Kurzlinks über einen eigenen YOURLS-Server (optional)
  · Adresse der yourls-api.php, Signatur, Präfix und Gültigkeit stehen NUR im Browser dieses Geräts (localStorage).
    Sie kommen nie in eine Datei oder ins Repository.
  · Angelegte Kurzlinks merkt sich das Gerät, damit derselbe Link nicht doppelt angelegt wird.
  · Die Anfragen laufen per JSONP (Skript-Anfrage) und brauchen kein CORS.
  · Ablauf (optional) braucht das YOURLS-Plugin „Expiry“: Nach Ablauf leitet der Kurzlink auf den normalen Link um.
*/
"use strict";
const MSK = (()=>{
  const KEY = 'mathespiele-kurzlinks-v1';
  const load = ()=>{ try{ const o = JSON.parse(localStorage.getItem(KEY)||'null'); return o && typeof o==='object' ? o : {}; }catch(e){ return {}; } };
  const save = o=>{ try{ localStorage.setItem(KEY, JSON.stringify(o)); return true; }catch(e){ return false; } };

  function jsonp(cfg, params){
    return new Promise((res, rej)=>{
      if(!/^https?:\/\//i.test(cfg.api||'')){ rej(new Error('Die Adresse der YOURLS-API fehlt oder beginnt nicht mit https://.')); return; }
      const cb = 'mscb'+Date.now()+Math.floor(Math.random()*1e6), s = document.createElement('script');
      const p = Object.assign({signature:cfg.sig, format:'jsonp', callback:cb}, params);
      const q = Object.keys(p).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(p[k]));
      let t;
      const done = ()=>{ clearTimeout(t); try{ delete window[cb]; }catch(e){ window[cb]=undefined; } if(s.parentNode) s.parentNode.removeChild(s); };
      window[cb] = r=>{ done(); res(r); };
      s.onerror = ()=>{ done(); rej(new Error('Der Kurzlink-Dienst antwortet nicht. Prüfe Adresse, HTTPS und Verbindung.')); };
      t = setTimeout(()=>{ done(); rej(new Error('Zeitüberschreitung beim Kurzlink-Dienst.')); }, 12000);
      s.src = cfg.api + (cfg.api.indexOf('?')<0 ? '?' : '&') + q.join('&');
      document.head.appendChild(s);
    });
  }
  const slug = t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  /* kurzer, fester Fingerabdruck des langen Links → gleicher Link = gleiches Kürzel */
  function hash(s){ let h=0x811c9dc5; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0; } return h.toString(36).padStart(6,'0').slice(-6); }

  return {
    KEY,
    cfg(){ const o=load(); return {api:o.api||'', sig:o.sig||'', prefix:o.prefix||'ms-', tage:+o.tage||0}; },
    setCfg(c){ const o=load(); Object.assign(o,{api:c.api.trim(), sig:c.sig.trim(), prefix:(c.prefix||'').trim()||'ms-', tage:Math.max(0,Math.min(3650,parseInt(c.tage,10)||0))}); return save(o); },
    clearCfg(){ const o=load(); delete o.api; delete o.sig; return save(o); },
    ready(){ const c=this.cfg(); return !!(c.api && c.sig); },
    links(){ return load().links || {}; },
    get(longUrl){ return this.links()[longUrl] || null; },
    remove(longUrl){ const o=load(); if(o.links){ delete o.links[longUrl]; save(o); } },
    keyword(spiel,longUrl){ const c=this.cfg(); return (c.prefix||'ms-') + (slug(spiel)||'spiel') + '-' + hash(longUrl); },

    test(){
      return jsonp(this.cfg(), {action:'db-stats'}).then(r=>{
        if(r && (r.statusCode===200 || r['db-stats'])) return r['db-stats']||{};
        throw new Error((r&&r.message)||'Zugang abgelehnt. Prüfe die Signatur.');
      });
    },
    /* Kurzlink für longUrl anlegen (oder vorhandenen mit gleichem Kürzel wiederverwenden) */
    async create(spiel, longUrl, title){
      const cfg = this.cfg(), kw = this.keyword(spiel,longUrl);
      let r = await jsonp(cfg, {action:'shorturl', url:longUrl, keyword:kw, title:title||''});
      let short = '';
      if(r && r.shorturl && (r.status==='success' || r.code==='error:url')) short = String(r.shorturl);
      else if(r && r.code==='error:keyword'){
        const x = await jsonp(cfg, {action:'expand', shorturl:kw});
        if(x && x.longurl===longUrl && x.shorturl) short = String(x.shorturl);
        else throw new Error('Das Kürzel „'+kw+'“ ist schon für eine andere Adresse vergeben.');
      }
      else throw new Error((r&&r.message)||'Unbekannter Fehler des Kurzlink-Dienstes.');
      const entry = {s:short, spiel, titel:title||'', t:Date.now()};
      if(cfg.tage>0){
        const p = {action:'expiry', shorturl:kw, expiry:'clock', age:String(cfg.tage), ageMod:'day', postx:longUrl};
        const a = await jsonp(cfg,p).catch(e=>({message:e.message}));
        if(a && (a.statusCode===200 || a.status==='success' || a.expiry || a.message==='success')) entry.ab = Date.now()+cfg.tage*864e5;
        else entry.abFehler = 'Ablaufdatum nicht gesetzt'+(a&&a.message?' ('+a.message+')':'')+' – ist das Plugin YOURLS-Expiry aktiv?';
      }
      const o = load(); o.links = o.links||{}; o.links[longUrl] = entry; save(o);
      return entry;
    }
  };
})();
