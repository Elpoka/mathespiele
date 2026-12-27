/*
  Mathespiele – gemeinsamer Aufgabengenerator
  Wird von allen Spielen geladen:  <script src="../../gemeinsam/aufgaben.js"></script>

  GEN.<art>(stufe)  liefert {html, answer, traps?, eq?}
    Arten: mul, div, pow, plaw, root, mix, neg  ·  Stufen: 1 leicht, 2 mittel, 3 schwer
  makeChoices(aufgabe)  → 9 Antwortmöglichkeiten (richtige + typische Fehler), gemischt
  makeTask(arten, stufe, benutzt)  → neue Aufgabe ohne baldige Wiederholung
  MS  → Hilfsfunktionen (fmt, esc, Namen der Arten/Stufen, Zufall mit Startwert)
  Alle Ergebnisse sind ganze Zahlen.
*/
"use strict";
// GEN-START
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const M='·', D=':', MINUS='−';
const sup=(b,e)=>`${b}<sup>${e}</sup>`;
const rt=(s,v)=>`<span class="root">${s}<span class="rad">${v}</span></span>`;
const T=(html,answer,traps)=>({html,answer,traps});

function pair(L){
  let a,b,k;
  if(L===1){a=r(2,10);b=r(2,10);}
  else if(L===2){k=r(1,3);
    if(k===1){a=r(2,12);b=r(2,12);}
    else if(k===2){a=r(1,9)*10;b=r(2,9);}
    else{a=r(11,15);b=r(2,6);}}
  else{k=r(1,4);
    if(k===1){a=r(12,19);b=r(3,9);}
    else if(k===2){a=pick([15,25,50,75]);b=r(2,8);}
    else if(k===3){a=r(11,15);b=r(11,15);}
    else{a=r(2,9)*100;b=r(2,9);}}
  return Math.random()<.5?[a,b]:[b,a];
}

const GEN={
  mul(L){const[a,b]=pair(L);return T(`${a} ${M} ${b}`,a*b,[a*b+a,a*b-a,a*b+b,a*b-b,a+b]);},

  div(L){const[a,b]=pair(L);return T(`${a*b} ${D} ${a}`,b,[b+1,b-1,b*10,a]);},

  pow(L){
    const mx=arr=>arr[L-1];
    const f=[
      ()=>{const b=r(1,mx([10,15,20]));return T(sup(b,2),b*b,[2*b,b*b+b,b*b-b,(b+1)*(b+1),(b-1)*(b-1)]);},
      ()=>{const b=r(1,mx([10,15,20]));return T(sup(b,2),b*b,[2*b,b+2,(b+1)*(b+1),(b-1)*(b-1)]);},
      ()=>{const b=r(1,mx([3,5,10]));return T(sup(b,3),b**3,[3*b,b*b,b**3+b,b**3-b*b]);},
      ()=>{const e=r(1,mx([5,8,10]));return T(sup(2,e),2**e,[2*e,2**e*2,2**e/2,e*e]);},
      ()=>{const e=r(1,mx([3,4,5]));return T(sup(3,e),3**e,[3*e,3**e*3,e**3]);},
      ()=>{const e=r(1,mx([2,3,4]));return T(sup(5,e),5**e,[5*e,5**e*5,e**5]);},
      ()=>{const e=r(1,mx([3,6,6]));return T(sup(10,e),10**e,[10*e,10**e*10,10**e/10]);},
      ()=>{const b=r(2,mx([20,99,999]));return Math.random()<.5?T(sup(b,0),1,[0,b]):T(sup(b,1),b,[1,0,b*b]);},
    ];
    if(L>=2) f.push(()=>{const e=r(1,L===2?3:4);return T(sup(4,e),4**e);});
    if(L===3){
      f.push(()=>{const b=r(2,6),e=b<=5?pick([2,3]):2;return T(sup(`(${MINUS}${b})`,e),(-b)**e);});
      f.push(()=>{const a=r(2,6),b=r(2,6);return T(`${sup(a,2)} + ${sup(b,2)}`,a*a+b*b);});
      f.push(()=>{const e=r(2,5),c=r(2,9);return T(`${sup(2,e)} ${M} ${c}`,2**e*c);});
    }
    return pick(f)();
  },

  root(L){
    const sq=()=>{const b=r(1,[10,15,20][L-1]);return T(rt('√',b*b),b);};
    const f=[sq,sq];
    if(L>=2) f.push(()=>{const b=r(1,L===2?5:10);return T(rt('∛',b**3),b);});
    if(L===3){
      f.push(()=>{const b=r(2,12),c=r(2,9);return T(`${rt('√',b*b)} ${M} ${c}`,b*c);});
      f.push(()=>{const b=r(2,12),c=r(2,12);return T(`${rt('√',b*b)} + ${rt('√',c*c)}`,b+c);});
    }
    return pick(f)();
  },

  mix(L){
    const f=[];
    if(L===1){
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(1,20);return T(`${a} ${M} ${b} + ${c}`,a*b+c);});
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(1,a*b);return T(`${a} ${M} ${b} ${MINUS} ${c}`,a*b-c);});
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(1,30);return T(`${c} + ${a} ${M} ${b}`,c+a*b);});
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(1,20);return T(`${a*b} ${D} ${a} + ${c}`,b+c);});
    }else if(L===2){
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(2,9);return T(`(${a} + ${b}) ${M} ${c}`,(a+b)*c);});
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(2,9),d=r(2,9);return T(`${a} ${M} ${b} + ${c} ${M} ${d}`,a*b+c*d);});
      f.push(()=>{const a=r(2,12),b=r(1,30);return T(`${sup(a,2)} + ${b}`,a*a+b);});
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(2,9);return T(`${a*b} ${D} ${a} ${M} ${c}`,b*c);});
      f.push(()=>{const a=r(3,12),b=r(1,a-1),c=r(2,9);return T(`(${a} ${MINUS} ${b}) ${M} ${c}`,(a-b)*c);});
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(1,a*b);return T(`${a} ${M} ${b} ${MINUS} ${c}`,a*b-c);});
    }else{
      f.push(()=>{const a=r(2,12),b=r(2,12),c=r(2,9),d=r(2,9);return T(`${a} ${M} ${b} ${MINUS} ${c} ${M} ${d}`,a*b-c*d);});
      f.push(()=>{const a=r(1,9),b=r(2,15),c=r(2,9);return T(`(${a} ${MINUS} ${b}) ${M} ${c}`,(a-b)*c);});
      f.push(()=>{const a=r(2,15),b=r(1,12);return T(`${sup(a,2)} ${MINUS} ${sup(b,2)}`,a*a-b*b);});
      f.push(()=>{const e=r(2,6),b=r(2,9),c=r(2,9);return T(`${sup(2,e)} + ${b} ${M} ${c}`,2**e+b*c);});
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(2,12);return T(`${c} ${M} ${a*b} ${D} ${a}`,c*b);});
      f.push(()=>{const a=r(2,9),b=r(2,9),c=r(2,9),d=r(2,9);return T(`${a*b} ${D} ${a} ${MINUS} ${c} ${M} ${d}`,b-c*d);});
    }
    return pick(f)();
  },

  neg(L){
    const A=()=>r(2,9), f=[];
    f.push(()=>{const a=A(),b=A();return T(`(${MINUS}${a}) ${M} ${b}`,-a*b);});
    f.push(()=>{const a=A(),b=A();return T(`${a} ${M} (${MINUS}${b})`,-a*b);});
    f.push(()=>{const a=A(),b=A();return T(`(${MINUS}${a}) ${M} (${MINUS}${b})`,a*b);});
    f.push(()=>{const a=r(2,20),b=r(2,20);return T(`${MINUS}${a} + ${b}`,b-a);});
    f.push(()=>{const a=r(2,20),b=r(2,20);return T(`${a} ${MINUS} ${b}`,a-b);});
    if(L>=2){
      f.push(()=>{const a=A(),b=A();return T(`(${MINUS}${a*b}) ${D} ${a}`,-b);});
      f.push(()=>{const a=A(),b=A();return T(`${a*b} ${D} (${MINUS}${a})`,-b);});
      f.push(()=>{const a=A(),b=A();return T(`(${MINUS}${a*b}) ${D} (${MINUS}${a})`,b);});
      f.push(()=>{const a=r(2,10);return T(sup(`(${MINUS}${a})`,2),a*a);});
    }
    if(L===3){
      f.push(()=>{const a=A(),b=A(),c=r(1,30);return T(`(${MINUS}${a}) ${M} ${b} + ${c}`,-a*b+c);});
      f.push(()=>{const e=r(2,6);return T(sup(`(${MINUS}2)`,e),(-2)**e);});
      f.push(()=>{const a=r(2,5);return T(sup(`(${MINUS}${a})`,3),-(a**3));});
      f.push(()=>{const a=r(2,5),b=r(2,5),c=r(2,5);return T(`(${MINUS}${a}) ${M} (${MINUS}${b}) ${M} (${MINUS}${c})`,-a*b*c);});
    }
    return pick(f)();
  }
};

/* ---------- Potenzgesetze: Terme vereinfachen, gesucht ist der Exponent bzw. der Vorfaktor ---------- */
const VARS=['a','b','x','y','z','m','n','k','p','q'];
const V=v=>`<i>${v}</i>`;
const ex=e=>e<0?`${MINUS}${-e}`:`${e}`;
const P=(base,e)=>e===1?base:`${base}<sup>${ex(e)}</sup>`;
const GAP='<span class="gap">?</span>';
const PG=base=>`${base}<sup>${GAP}</sup>`;
const Q=(html,answer,chk,traps)=>({html,answer,eq:true,chk,traps});   // chk: Kontrollgleichung für den Selbsttest
const two=()=>{const a=pick(VARS);let b;do{b=pick(VARS);}while(b===a);return [a,b];};

GEN.plaw=function(L){
  const f=[];
  // --- leicht: je ein Gesetz ---
  f.push(()=>{const x=V(pick(VARS)),m=r(2,9),n=r(2,9);return Q(`${P(x,m)} ${M} ${P(x,n)} = ${PG(x)}`,m+n,`v**${m}*v**${n}==v**G`,[m*n,Math.abs(m-n)]);});
  f.push(()=>{const x=V(pick(VARS)),n=r(2,8),m=n+r(1,8);return Q(`${P(x,m)} ${D} ${P(x,n)} = ${PG(x)}`,m-n,`v**${m}/v**${n}==v**G`,[m+n,m/n,n-m]);});
  f.push(()=>{const x=V(pick(VARS)),m=r(2,6),n=r(2,5);return Q(`(${P(x,m)})<sup>${n}</sup> = ${PG(x)}`,m*n,`(v**${m})**${n}==v**G`,[m+n,m**n]);});
  f.push(()=>{const b=r(2,9),m=r(2,9),n=r(2,9);return Q(`${P(b,m)} ${M} ${P(b,n)} = ${PG(b)}`,m+n,`${b}**${m}*${b}**${n}==${b}**G`,[m*n,m+n+1]);});
  f.push(()=>{const b=r(2,9),n=r(2,8),m=n+r(1,8);return Q(`${P(b,m)} ${D} ${P(b,n)} = ${PG(b)}`,m-n,`${b}**${m}/${b}**${n}==${b}**G`,[m+n,m/n]);});
  f.push(()=>{const x=V(pick(VARS)),n=r(2,9);return Q(`${x} ${M} ${P(x,n)} = ${PG(x)}`,n+1,`v*v**${n}==v**G`,[n,2*n]);});
  f.push(()=>{const x=V(pick(VARS)),e=r(2,6),a=r(2,9),b=r(2,9);return Q(`${a}${P(x,e)} + ${b}${P(x,e)} = ${GAP}${P(x,e)}`,a+b,`${a}*v**${e}+${b}*v**${e}==G*v**${e}`,[a*b,a+b+1]);});
  if(L>=2){
    f.push(()=>{const x=V(pick(VARS)),a=r(2,7),b=r(2,7),c=r(2,7);return Q(`${P(x,a)} ${M} ${P(x,b)} ${M} ${P(x,c)} = ${PG(x)}`,a+b+c,`v**${a}*v**${b}*v**${c}==v**G`,[a*b*c,a+b+c-1,a+b+c+1]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(3,8),n=r(2,6),k=r(1,m+n-1);return Q(`${P(x,m)} ${M} ${P(x,n)} ${D} ${P(x,k)} = ${PG(x)}`,m+n-k,`v**${m}*v**${n}/v**${k}==v**G`,[m*n-k,m+n+k,m*n/k]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(2,5),n=r(2,4),k=r(1,m*n-1);return Q(`(${P(x,m)})<sup>${n}</sup> ${D} ${P(x,k)} = ${PG(x)}`,m*n-k,`(v**${m})**${n}/v**${k}==v**G`,[m+n-k,m*n+k,m*n/k]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(2,9);return Q(`${P(x,m)} ${D} ${P(x,m)} = ${PG(x)}`,0,`v**${m}/v**${m}==v**G`,[1,m,2*m]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(2,6),n=r(2,6),a=r(2,9),b=r(2,9);return Q(`${a}${P(x,m)} ${M} ${b}${P(x,n)} = ${GAP} ${M} ${P(x,m+n)}`,a*b,`${a}*v**${m}*${b}*v**${n}==G*v**${m+n}`,[a+b,a*b+1,a*b-1]);});
    f.push(()=>{const x=V(pick(VARS)),e=r(2,6),a=r(8,20),b=r(2,a-1);return Q(`${a}${P(x,e)} ${MINUS} ${b}${P(x,e)} = ${GAP}${P(x,e)}`,a-b,`${a}*v**${e}-${b}*v**${e}==G*v**${e}`,[a+b,a-b+1,a-b-1]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(2,8),k=m+r(2,9);return Q(`${P(x,m)} ${M} ${PG(x)} = ${P(x,k)}`,k-m,`v**${m}*v**G==v**${k}`,[k+m,k/m]);});
    f.push(()=>{const [a,b]=two(),n=r(2,9);return Q(`${P(V(a),n)} ${M} ${P(V(b),n)} = (${V(a)}${V(b)})<sup>${GAP}</sup>`,n,`v**${n}*w**${n}==(v*w)**G`,[2*n,n*n]);});
    f.push(()=>{const [a,b]=two(),m=r(2,5),n=r(2,4);return Q(`(${P(V(a),m)}${V(b)})<sup>${n}</sup> = ${P(V(a),m*n)}${PG(V(b))}`,n,`(v**${m}*w)**${n}==v**${m*n}*w**G`,[m*n,m+n,1]);});
  }
  if(L===3){
    f.push(()=>{const x=V(pick(VARS)),m=r(2,8),n=r(1,9);return Q(`${P(x,-m)} ${M} ${P(x,n)} = ${PG(x)}`,n-m,`v**(${-m})*v**${n}==v**G`,[n+m,m-n,-m*n]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(1,7),n=m+r(1,6);return Q(`${P(x,m)} ${D} ${P(x,n)} = ${PG(x)}`,m-n,`v**${m}/v**${n}==v**G`,[n-m,m+n]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(2,4),n=r(2,4);return Q(`(${P(x,-m)})<sup>${n}</sup> = ${PG(x)}`,-m*n,`(v**(${-m}))**${n}==v**G`,[m*n,-m+n,-m-n]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(1,9);return Q(`1 ${D} ${P(x,m)} = ${PG(x)}`,-m,`1/v**${m}==v**G`,[m,1-m,0]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(2,5),n=r(2,5);return Q(`(${P(x,m)})<sup>${GAP}</sup> = ${P(x,m*n)}`,n,`(v**${m})**G==v**${m*n}`,[m*n-m,m*n+m]);});
    f.push(()=>{const x=V(pick(VARS)),n=r(1,5),m=n+r(1,6),a=r(2,6),b=r(2,9);return Q(`${a*b}${P(x,m)} ${D} (${a}${P(x,n)}) = ${GAP} ${M} ${P(x,m-n)}`,b,`${a*b}*v**${m}/(${a}*v**${n})==G*v**${m-n}`,[a*b-a,a,b+1]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(2,5),n=r(2,5),a=r(2,9),b=r(2,9),c=r(2,30);return Q(`${a}${P(x,m)} ${M} ${b}${P(x,n)} ${MINUS} ${c}${P(x,m+n)} = ${GAP}${P(x,m+n)}`,a*b-c,`${a}*v**${m}*${b}*v**${n}-${c}*v**${m+n}==G*v**${m+n}`,[a+b-c,c-a*b,a*b+c]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(2,8),n=r(2,8),k=r(2,6);return Q(`${P(x,m)} ${M} ${P(x,n)} ${D} (${P(x,k)})<sup>2</sup> = ${PG(x)}`,m+n-2*k,`v**${m}*v**${n}/(v**${k})**2==v**G`,[m+n-k-2,m+n+2*k,m+n-k*k]);});
    f.push(()=>{const x=V(pick(VARS)),m=r(1,8),n=r(1,8);return Q(`${P(x,-m)} ${D} ${P(x,-n)} = ${PG(x)}`,n-m,`v**(${-m})/v**(${-n})==v**G`,[m-n,-m-n,m+n]);});
    f.push(()=>{const [a,b]=two(),m=r(2,6),n=r(2,6),k=r(1,m-1);return Q(`${P(V(a),m)}${P(V(b),n)} ${D} (${P(V(a),k)}${P(V(b),n)}) = ${PG(V(a))}`,m-k,`v**${m}*w**${n}/(v**${k}*w**${n})==v**G`,[m+k,m-k+n,m/k]);});
  }
  return pick(f)();
};

// 9 Antwortmöglichkeiten: richtige Lösung + typische Fehler + nahe Werte, zufällig angeordnet
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function makeChoices(t){
  const a=t.answer, out=[a];
  const negOK=a<0||/\(−|^−|<sup>−/.test(t.html);   // negative Ablenker nur, wo negative Zahlen vorkommen
  const lim=Math.max(25,Math.abs(a)*3);
  const add=v=>{if(out.length<9&&Number.isInteger(v)&&!out.includes(v)&&(negOK||v>=0)&&Math.abs(v)<=lim)out.push(v);};
  shuffle(t.traps||[]).forEach(add);
  if(negOK&&a!==0) add(-a);
  if(Math.abs(a)>=12){
    const s=String(Math.abs(a));
    add(Math.sign(a)*parseInt(s.slice(0,-2)+s.slice(-1)+s.slice(-2,-1),10));   // Zahlendreher
  }
  const offs=Math.abs(a)<=20?[1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8,-8,9,-9,10,-10]
                            :[1,-1,2,-2,10,-10,4,-4,5,-5,20,-20,3,-3,6,-6,8,-8,9,-9,12,-12,30,-30,50,-50];
  [...shuffle(offs.slice(0,6)),...shuffle(offs.slice(6))].forEach(o=>add(a+o));
  for(let k=11;out.length<9;k++){add(a+k);add(a-k);if(k>500)break;}
  return shuffle(out);
}

// Neue Aufgabe ziehen, Wiederholungen vermeiden
function makeTask(cats,L,used){
  let t, tries=0;
  do{ t=GEN[pick(cats)](L); tries++; }while(used.has(t.html) && tries<80);
  if(used.size>600) used.clear();
  used.add(t.html);
  return t;
}
// GEN-END

/* ---------- Hilfen für alle Spiele ---------- */
const MS={
  CAT_NAMES:{mul:'Multiplizieren',div:'Dividieren',pow:'Potenzen ausrechnen',plaw:'Potenzgesetze (vereinfachen)',root:'Wurzeln',mix:'Punkt vor Strich',neg:'Negative Zahlen'},
  CAT_LABELS:{mul:'Multiplizieren',div:'Dividieren',pow:'Potenzen ausrechnen (z.&nbsp;B. 8²)',plaw:'Potenzgesetze: vereinfachen (z.&nbsp;B. a³·a⁵&nbsp;=&nbsp;a<sup>?</sup>)',root:'Wurzeln',mix:'Punkt vor Strich',neg:'Negative Zahlen'},
  LVL_NAMES:{1:'Leicht',2:'Mittel',3:'Schwer'},
  fmt:v=>v<0?MINUS+(-v):String(v),
  esc:s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
  /* Lösung einer Aufgabe als HTML (Lücke gefüllt bzw. „= Ergebnis“) */
  solution(t){return t.eq?t.html.replace('<span class="gap">?</span>',`<span class="sol">${MS.fmt(t.answer)}</span>`):`${t.html} = ${MS.fmt(t.answer)}`;},
  /* Aufgabe als HTML für die Anzeige */
  taskHtml(t){return t.eq?t.html:t.html+' =';},
  /* Zufallszahlen mit Startwert: gleiche Aufgaben für alle (z. B. Rechenrallye) */
  rng(seed){let a=seed>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};},
  withSeed(seed,fn){const orig=Math.random;Math.random=MS.rng(seed);try{return fn();}finally{Math.random=orig;}}
};
