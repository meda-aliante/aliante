(function(){
var css='.wg{background:#f7f9fc;border:2px solid #1e3a8a;border-radius:10px;padding:10px 12px;margin:10px 0}'
+'.wg label{display:block;margin:8px 0 2px;font-size:15px}.wg input[type=range]{width:100%;margin:4px 0 6px}'
+'.wg .gv{font-size:17px;font-weight:700;color:#1e3a8a}.wg .vd{border-radius:8px;padding:9px 11px;margin:8px 0 2px;font-size:15px;line-height:1.4}'
+'.wg svg{width:100%;height:auto;display:block;background:#fff;border:1px solid #d8dce4;border-radius:8px}'
+'.wg .row2{display:block;margin:4px 0}.spq{position:absolute;right:6px;z-index:5;background:#fbbf24;color:#1f2937;font:700 12px/1.2 Helvetica,Arial,sans-serif;padding:6px 10px;border-radius:14px;box-shadow:0 1px 4px rgba(0,0,0,.3);cursor:pointer;-webkit-tap-highlight-color:transparent}'
+'.sp .tl{background:#fff7e6;border-left:4px solid #f59e0b;padding:8px 10px;margin:8px 0;border-radius:4px}';
var st=document.createElement('style');st.appendChild(document.createTextNode(css));document.head.appendChild(st);
function f(x){var s=(Math.round(x*10)/10).toString().replace('.',',');return s}
function sg(x){return (x>0?'+':'')+f(x)}
var host=document.getElementById('spw');
if(host){
host.innerHTML='<div class="tl"><b>L\'idea in una frase:</b> una bolla d\'aria <b>pi\u00f9 calda</b> di quella intorno \u00e8 pi\u00f9 leggera e <b>sale</b>, come una mongolfiera; una bolla <b>pi\u00f9 fredda</b> \u00e8 pi\u00f9 pesante e <b>scende</b>. L\'unica domanda \u00e8: <i>salendo, la bolla resta pi\u00f9 calda dell\'aria che trova?</i></div>'
+'<div class="wg"><div><b>Prova tu:</b> muovi il cursore e guarda cosa fa la bolla.</div>'
+'<label>Quanto si raffredda l\'aria intorno: <span class="gv"><span id="gv"></span> \u00b0C ogni 100 m</span></label>'
+'<input type="range" id="gs" min="2" max="20" value="5" step="1">'
+'<span class="row2"><label style="display:inline"><input type="checkbox" id="gh" checked> il suolo ha scaldato la bolla di +1 \u00b0C</label></span>'
+'<span class="row2"><label style="display:inline"><input type="checkbox" id="gu"> bolla umida (si forma una nube a 300 m)</label></span>'
+'<div id="gsv"></div><div class="vd" id="gvd"></div></div>';
var gs=document.getElementById('gs'),gh=document.getElementById('gh'),gu=document.getElementById('gu');
function run(){
 var G=gs.value/10,H0=gh.checked?1:0,hum=gu.checked,K=8,i,amb=[],bol=[];
 document.getElementById('gv').textContent=f(G);
 for(i=0;i<=K;i++){amb.push(20-G*i);var b=20+H0-Math.min(i,hum?3:99)*1-(hum?Math.max(0,i-3)*0.5:0);if(!hum)b=20+H0-i;bol.push(b)}
 var stop=-1,warmAll=true,eqAll=true;
 for(i=1;i<=K;i++){var d=bol[i]-amb[i];if(d<-0.05&&stop<0)stop=i;if(d<=0.05)warmAll=false;if(Math.abs(d)>0.05)eqAll=false}
 var svg='<svg viewBox="0 0 360 430" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial,sans-serif">';
 svg+='<text x="105" y="16" font-size="13" text-anchor="middle" fill="#555">aria intorno</text><text x="255" y="16" font-size="13" text-anchor="middle" fill="#555">la bolla</text>';
 for(i=K;i>=0;i--){var y=40+(K-i)*44;var d2=bol[i]-amb[i];
  svg+='<line x1="48" y1="'+y+'" x2="350" y2="'+y+'" stroke="#e1e6ee" stroke-dasharray="4 4"/>';
  svg+='<text x="42" y="'+(y+5)+'" font-size="13" text-anchor="end" fill="#555">'+(i*100)+' m</text>';
  svg+='<rect x="62" y="'+(y-15)+'" width="86" height="30" rx="6" fill="#e3e8ef" stroke="#9aa5b5"/><text x="105" y="'+(y+6)+'" font-size="16" text-anchor="middle">'+f(amb[i])+' \u00b0C</text>';
  var col=d2>0.05?'#f6a35a':(d2<-0.05?'#7fb6e6':'#dcdcdc');
  var op=(stop>0&&i>=stop)?0.35:1;
  svg+='<g opacity="'+op+'"><circle cx="215" cy="'+y+'" r="19" fill="'+col+'" stroke="#333" stroke-width="2"/><text x="215" y="'+(y+5)+'" font-size="14" font-weight="700" text-anchor="middle">'+f(bol[i])+'</text>';
  if(i>0){var tx=d2>0.05?sg(d2)+' pi\u00f9 calda \u2191':(d2<-0.05?f(d2)+' pi\u00f9 fredda \u2193':'uguale =');svg+='<text x="242" y="'+(y+5)+'" font-size="12" font-weight="700" fill="'+(d2>0.05?'#c4400f':(d2<-0.05?'#1d5f96':'#555'))+'">'+tx+'</text>'}
  svg+='</g>';
  if(hum&&i===3)svg+='<text x="172" y="'+(y+7)+'" font-size="22" text-anchor="middle">\u2601</text>';
 }
 if(stop>0){var ys=40+(K-stop+0.5)*44;svg+='<line x1="48" y1="'+ys+'" x2="350" y2="'+ys+'" stroke="#d62828" stroke-width="3"/><text x="352" y="'+(ys-5)+'" font-size="12" font-weight="700" text-anchor="end" fill="#d62828">si ferma qui \u270b</text>'}
 svg+='<rect x="48" y="'+(40+K*44+22)+'" width="302" height="6" fill="#8a6b3f"/></svg>';
 document.getElementById('gsv').innerHTML=svg;
 var air=Math.abs(G-1)<0.05?'INDIFFERENTE':(G<1?'STABILE':'INSTABILE');
 var msg,bg,h=Math.round;
 if(stop===1){msg='La bolla, appena sale di 100 m, diventa <b>pi\u00f9 fredda</b> dell\'aria intorno: \u00e8 pi\u00f9 pesante e <b>torna subito gi\u00f9</b>.';bg='#dbeafe'}
 else if(stop>1){msg='La bolla <b>sale finch\u00e9 resta pi\u00f9 calda</b> dell\'aria intorno; verso <b>'+((stop-1)*100)+'\u2013'+(stop*100)+' m</b> diventa pi\u00f9 fredda e <b>si ferma</b>. Il vantaggio iniziale si \u00e8 esaurito.';bg='#dbeafe'}
 else if(warmAll){msg='A ogni quota la bolla \u00e8 <b>pi\u00f9 calda</b> dell\'aria intorno: non perde mai il vantaggio e <b>continua a salire</b>. \u00c8 una termica che diventa un cumulo.';bg='#fed7aa'}
 else if(eqAll){msg='A ogni quota la bolla ha <b>la stessa temperatura</b> dell\'aria intorno: non \u00e8 n\u00e9 pi\u00f9 leggera n\u00e9 pi\u00f9 pesante e <b>resta dove l\'hai portata</b>.';bg='#e5e7eb'}
 else{msg='Situazione intermedia: guarda i colori.';bg='#e5e7eb'}
 var cls='Aria <b>'+air+'</b>';
 if(hum&&G<1&&warmAll)cls+=' per la bolla secca, ma la bolla <b>umida</b> ce la fa: dopo la condensazione cala solo 0,5 \u00b0C ogni 100 m e riprende a salire (instabilit\u00e0 condizionata)';
 else if(!hum)cls+=': l\'aria intorno cala '+(G<1?'<b>meno</b>':(G>1?'<b>pi\u00f9</b>':'<b>esattamente</b>'))+' di 1 \u00b0C/100 m, che \u00e8 quanto cala la bolla secca';
 var vd=document.getElementById('gvd');vd.style.background=bg;vd.innerHTML=cls+'.<br>'+msg;
}
gs.oninput=run;gs.onchange=run;gh.onclick=run;gu.onclick=run;run();

// ---- sezione adiabatiche
var d2=document.createElement('div');d2.id='spd';
d2.innerHTML='<h2 style="margin:18px 0 6px;font-size:19px;color:#1e3a8a">Adiabatica secca e satura: cosa sono e come si leggono nel grafico</h2>'
+'<div class="tl"><b>\u00abAdiabatica\u00bb vuol dire senza scambio di calore con l\'esterno.</b> La bolla \u00e8 grande e sale in fretta: non fa in tempo a cedere o ricevere calore dall\'aria intorno. Eppure si raffredda, perch\u00e9 salendo trova meno pressione, <b>si espande</b> e spende energia per allargarsi (come la bomboletta spray che si fredda quando la usi). Si raffredda da sola, non perch\u00e9 ceda calore.</div>'
+'<p><b>Secca</b> = la bolla non contiene nube: niente condensa. Si raffredda di <b>1 \u00b0C ogni 100 m</b>.</p>'
+'<p><b>Satura</b> = la bolla \u00e8 piena di umidit\u00e0 e, arrivata al punto di rugiada, il vapore <b>condensa</b> in goccioline (la nube). Condensando il vapore <b>libera calore</b>, che riscalda la bolla e compensa met\u00e0 del raffreddamento: ora cala solo <b>0,5 \u00b0C ogni 100 m</b> circa.</p>'
+'<h3>Come si leggono le linee nel grafico</h3>'
+'<p>Nel diagramma la <b>temperatura sta in orizzontale</b> e la <b>quota in verticale</b>. Una linea che sale cala di temperatura andando verso sinistra: quanto pi\u00f9 la bolla si raffredda in fretta, tanto pi\u00f9 la linea \u00e8 <b>inclinata</b> (\u00absdraiata\u00bb); quanto meno si raffredda, tanto pi\u00f9 la linea \u00e8 <b>dritta</b> (\u00abin piedi\u00bb).</p>'
+'<div class="k"><b>Adiabatica secca</b> (1 \u00b0C/100 m): linea <b>pi\u00f9 sdraiata</b> (le linee A).<br><b>Adiabatica satura</b> (0,5 \u00b0C/100 m): linea <b>pi\u00f9 in piedi</b> (le linee B).</div>'
+'<p><b>Attenzione:</b> la secca \u00e8 sdraiata perch\u00e9 la bolla secca si raffredda molto, <b>non perch\u00e9 \u00e8 \u00abaria instabile\u00bb</b>. Le adiabatiche non sono l\'aria: sono la <b>strada che fa la bolla</b>. L\'aria (stabile o instabile) \u00e8 un\'altra linea, la <b>curva di stato</b>, e si giudica <b>confrontandola con la secca</b>:</p>'
+'<div class="k">Curva di stato <b>pi\u00f9 in piedi</b> della secca (cala meno di 1 \u00b0C/100 m) \u2192 <b>STABILE</b>.<br>Curva di stato <b>pi\u00f9 sdraiata</b> della secca (cala pi\u00f9 di 1) \u2192 <b>INSTABILE</b>.<br><b>Parallela</b> alla secca \u2192 <b>INDIFFERENTE</b>.<br>Tratto che va <b>verso destra</b> salendo (la temperatura aumenta) \u2192 <b>INVERSIONE</b>, molto stabile.</div>'
+'<div class="wg"><div><b>Prova tu sul grafico:</b> la bolla parte da 20 \u00b0C. Vince chi sta pi\u00f9 a destra (pi\u00f9 caldo).</div>'
+'<label>Curva di stato (aria intorno): cala di <span class="gv"><span id="gv2"></span> \u00b0C ogni 100 m</span></label>'
+'<input type="range" id="gs2" min="2" max="20" value="5" step="1">'
+'<span class="row2"><label style="display:inline"><input type="checkbox" id="gu2"> bolla umida (condensa a 300 m)</label></span>'
+'<div id="gsv2"></div><div class="vd" id="gvd2"></div></div>';
host.appendChild(d2);
var g2=document.getElementById('gs2'),u2=document.getElementById('gu2');
function run2(){
 var G=g2.value/10,hum=u2.checked,Z=8,i;document.getElementById('gv2').textContent=f(G);
 var X=function(T){return 50+(T-9)*23},Y=function(z){return 390-z/100*40};
 var sv='<svg viewBox="0 0 360 430" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial,sans-serif">';
 sv+='<text x="205" y="426" font-size="12" text-anchor="middle" fill="#555">temperatura \u2192 (\u00b0C)</text><text x="10" y="20" font-size="12" fill="#555">quota \u2191</text>';
 for(i=0;i<=Z;i++){sv+='<line x1="45" y1="'+Y(i*100)+'" x2="345" y2="'+Y(i*100)+'" stroke="#eef1f6"/><text x="40" y="'+(Y(i*100)+4)+'" font-size="11" text-anchor="end" fill="#777">'+(i*100)+' m</text>'}
 for(var T=10;T<=20;T+=5)sv+='<text x="'+X(T)+'" y="410" font-size="11" text-anchor="middle" fill="#777">'+T+'\u00b0</text>';
 // secca di riferimento
 sv+='<line x1="'+X(20)+'" y1="'+Y(0)+'" x2="'+X(20-Z)+'" y2="'+Y(Z*100)+'" stroke="#e11d48" stroke-width="2" stroke-dasharray="6 4"/>';
 sv+='<text x="'+(X(20-Z)-4)+'" y="'+(Y(Z*100)-6)+'" font-size="11" fill="#e11d48" text-anchor="middle">secca</text>';
 // satura di riferimento da 300 m
 sv+='<line x1="'+X(17)+'" y1="'+Y(300)+'" x2="'+X(17-0.5*5)+'" y2="'+Y(800)+'" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>';
 sv+='<text x="'+(X(17-2.5)+14)+'" y="'+(Y(800)-6)+'" font-size="11" fill="#2563eb" text-anchor="middle">satura</text>';
 // percorso bolla
 var bT=function(z){var k=z/100;if(!hum)return 20-k;return k<=3?20-k:17-0.5*(k-3)};
 var pts='';for(i=0;i<=Z;i++)pts+=X(bT(i*100))+','+Y(i*100)+' ';
 sv+='<polyline points="'+pts+'" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" opacity=".85"/>';
 var ps='';for(i=0;i<=Z;i++)ps+=X(20-G*i)+','+Y(i*100)+' ';
 sv+='<polyline points="'+ps+'" fill="none" stroke="#111" stroke-width="3.5"/>';
 sv+='<circle cx="'+X(bT(Z*100))+'" cy="'+Y(Z*100)+'" r="8" fill="#f59e0b" stroke="#333" stroke-width="2"/>';
 if(hum)sv+='<text x="'+(X(17)+22)+'" y="'+(Y(300)+4)+'" font-size="18">\u2601</text>';
 sv+='<rect x="45" y="390" width="300" height="5" fill="#8a6b3f"/>';
 sv+='<g font-size="12" font-weight="700"><rect x="58" y="12" width="14" height="6" fill="#f59e0b"/><text x="78" y="19" fill="#555">strada della bolla</text><rect x="190" y="12" width="14" height="4" fill="#111"/><text x="210" y="19" fill="#555">curva di stato (aria)</text></g></svg>';
 document.getElementById('gsv2').innerHTML=sv;
 var cmp=bT(Z*100)-(20-G*Z),air=Math.abs(G-1)<0.05?'INDIFFERENTE':(G<1?'STABILE':'INSTABILE');
 var m='Curva di stato '+(G<0.95?'<b>pi\u00f9 in piedi</b> della secca':(G>1.05?'<b>pi\u00f9 sdraiata</b> della secca':'<b>parallela</b> alla secca'))+' \u2192 aria <b>'+air+'</b>. ';
 m+=cmp>0.05?'La strada della bolla \u00e8 <b>a destra</b> della curva (pi\u00f9 calda): la bolla <b>sale</b>.':(cmp<-0.05?'La bolla finisce <b>a sinistra</b> della curva (pi\u00f9 fredda): <b>scende</b>.':'Le due linee coincidono: la bolla resta dov\'\u00e8.');
 if(hum&&G<1&&cmp>0.05)m+=' (Dopo la nube la bolla satura segue la linea blu, pi\u00f9 dritta, e supera la curva di stato.)';
 var v=document.getElementById('gvd2');v.style.background=cmp>0.05?'#fed7aa':(cmp<-0.05?'#dbeafe':'#e5e7eb');v.innerHTML=m;
}
g2.oninput=run2;g2.onchange=run2;u2.onclick=run2;run2();
}
// badge
var SET={};for(var n=19;n<=34;n++)SET[n]=1;for(n=45;n<=49;n++)SET[n]=1;var SD={};for(n=35;n<=42;n++){SET[n]=1;SD[n]=1}
function open(dd){var s=document.getElementById('sp');if(s){s.className='sp on';s.scrollTop=0;if(dd){var e=document.getElementById('spd');if(e)s.scrollTop=e.offsetTop-10}}}
var tries=0,t=setInterval(function(){
 tries++;var pages=document.querySelectorAll('.page');
 if(pages.length>0&&document.querySelectorAll('.row').length>0){clearInterval(t);
  var x=new XMLHttpRequest();x.open('GET','data.json');x.onreadystatechange=function(){
   if(x.readyState!==4)return;var d;try{d=JSON.parse(x.responseText)}catch(e){return}
   var PH=d.ph||{},W=595.276,H=841.89;
   for(var i=0;i<d.quizzes.length;i++){var q=d.quizzes[i];if(!SET[q.id])continue;
    var p=q.hy[0],ph=PH[p]||H,b=document.createElement('div');b.className='spq';
    b.style.top=((ph-q.hy[1]-22)/ph*100).toFixed(3)+'%';b.innerHTML=(SD[q.id]?'\ud83d\udca1 Spiegazione: adiabatiche e grafico':'\ud83d\udca1 Spiegazione completa: tocca qui');
    (function(dd){b.onclick=function(e){if(e&&e.stopPropagation)e.stopPropagation();open(dd)}})(!!SD[q.id]);
    pages[p].appendChild(b)}
  };x.send();
 }else if(tries>100)clearInterval(t)
},300);
})();
