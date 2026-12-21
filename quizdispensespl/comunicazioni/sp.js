(function(){
var css='.spm{display:none;position:fixed;left:0;top:0;right:0;bottom:0;z-index:50;background:rgba(15,23,42,.72);overflow:auto;-webkit-overflow-scrolling:touch}.spm.on{display:block}'
+'.spm .box{background:#fff;max-width:900px;margin:12px auto;border-radius:10px;padding:14px 16px 22px;color:#1f2937;font:15px/1.45 Helvetica,Arial,sans-serif}'
+'.spm h2{margin:0 0 6px;font-size:19px;color:#1e3a8a}.spm h3{margin:14px 0 4px;font-size:16px;color:#1e3a8a}.spm p{margin:6px 0}'
+'.spm .x{float:right;font:inherit;font-size:14px;border:0;border-radius:6px;padding:6px 12px;background:#1e3a8a;color:#fff}'
+'.spm .k{background:#eef2ff;border-left:4px solid #1e3a8a;padding:8px 10px;margin:8px 0;border-radius:4px}.spm .tl{background:#fff7e6;border-left:4px solid #f59e0b;padding:8px 10px;margin:8px 0;border-radius:4px}'
+'.spm .wg{background:#f7f9fc;border:2px solid #1e3a8a;border-radius:10px;padding:10px 12px;margin:10px 0}.spm .wg input[type=range]{width:100%;margin:4px 0 6px}.spm .wg svg{width:100%;height:auto;display:block;background:#fff;border:1px solid #d8dce4;border-radius:8px}'
+'.spm .vd{border-radius:8px;padding:9px 11px;margin:8px 0 2px;background:#dbeafe}.spm button.pr{font:inherit;font-size:13px;border:1px solid #1e3a8a;background:#fff;color:#1e3a8a;border-radius:14px;padding:5px 10px;margin:3px 4px 3px 0}'
+'.spq{position:absolute;right:6px;z-index:5;background:#fbbf24;color:#1f2937;font:700 12px/1.2 Helvetica,Arial,sans-serif;padding:6px 10px;border-radius:14px;box-shadow:0 1px 4px rgba(0,0,0,.3);cursor:pointer}';
var st=document.createElement('style');st.appendChild(document.createTextNode(css));document.head.appendChild(st);
function f(x,n){return (Math.round(x*Math.pow(10,n))/Math.pow(10,n)).toFixed(n).replace('.',',')}
var m=document.createElement('div');m.className='spm';m.id='spm';
m.innerHTML='<div class="box"><button class="x" id="spmx">Chiudi \u2715</button><h2>Le onde radio: lunghezza, ampiezza, frequenza</h2>'
+'<div class="tl"><b>Immagina un sasso nell\'acqua.</b> Dal punto in cui cade partono cerchi che si allargano. La radio fa lo stesso nell\'aria, ma con onde invisibili che viaggiano alla velocit\u00e0 della luce: <b>300.000 km al secondo</b>, sempre.</div>'
+'<h3>Le quattro parole da conoscere</h3>'
+'<p><b>Cresta e ventre:</b> il punto pi\u00f9 alto e il punto pi\u00f9 basso dell\'onda rispetto al livello di riposo.</p>'
+'<p><b>Ampiezza:</b> quanto \u00e8 alta l\'onda, dal livello di riposo fino alla cresta. \u00c8 la <b>forza</b> del segnale (come il volume). Non cambia la lunghezza n\u00e9 la frequenza.</p>'
+'<p><b>Lunghezza d\'onda (\u03bb):</b> la distanza tra due creste vicine, misurata in metri.</p>'
+'<p><b>Frequenza (f):</b> quanti cicli completi passano in <b>un secondo</b>. Si misura in hertz (Hz): 1 Hz = 1 ciclo al secondo.</p>'
+'<div class="k"><b>Il legame che devi ricordare:</b> la velocit\u00e0 \u00e8 sempre la stessa, quindi <b>pi\u00f9 cicli al secondo = onde pi\u00f9 corte</b>. Se la frequenza raddoppia, la lunghezza si dimezza.<br><b>\u03bb (metri) = 300 \u00f7 f (MHz)</b></div>'
+'<div class="wg"><div><b>Prova tu:</b> la riga rossa sotto misura sempre 10 metri. Cambia la frequenza e guarda quante onde ci stanno.</div>'
+'<p>Frequenza: <b id="rf"></b> MHz</p><input type="range" id="rfs" min="10" max="300" value="120" step="1">'
+'<div><button class="pr" data-f="30">30 MHz</button><button class="pr" data-f="118">118 MHz (inizio banda aero)</button><button class="pr" data-f="121.5">121,5 MHz (emergenza)</button><button class="pr" data-f="137">137 MHz (fine banda)</button></div>'
+'<p>Ampiezza (forza del segnale): <b id="ra"></b>%</p><input type="range" id="ras" min="20" max="100" value="60" step="5">'
+'<div id="rsv"></div><div class="vd" id="rt"></div></div>'
+'<h3>Esempi da esame</h3>'
+'<p><b>120 MHz</b> \u2192 300 \u00f7 120 = <b>2,5 m</b>. <b>150 MHz</b> \u2192 300 \u00f7 150 = <b>2 m</b>. <b>300 MHz</b> \u2192 300 \u00f7 300 = <b>1 m</b>.</p>'
+'<p>La banda VHF aeronautica (118\u2013137 MHz) ha onde lunghe circa <b>2,2\u20132,5 m</b>: per questo le antenne degli aerei sono corte.</p>'
+'<h3>Unit\u00e0 di misura</h3><p>1 kHz = 1.000 Hz \u00b7 1 MHz = 1.000 kHz \u00b7 1 GHz = 1.000 MHz. Quindi 121,5 MHz = 121.500 kHz = 121.500.000 cicli al secondo.</p></div>';
document.body.appendChild(m);
function draw(){var fr=+document.getElementById('rfs').value,am=+document.getElementById('ras').value;
 document.getElementById('rf').textContent=f(fr,1).replace(',0','');document.getElementById('ra').textContent=am;
 var lam=300/fr,n=10/lam,X0=30,X1=690,pm=(X1-X0)/10,A=70*am/100,cy=120;
 var s='<svg viewBox="0 0 720 240" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial,sans-serif"><line x1="'+X0+'" y1="'+cy+'" x2="'+X1+'" y2="'+cy+'" stroke="#9aa5b5" stroke-dasharray="6 5"/>';
 var pts='',x;for(x=0;x<=660;x+=2){pts+=(X0+x)+','+(cy-A*Math.sin(2*Math.PI*x/pm/lam)).toFixed(1)+' '}
 s+='<polyline fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linejoin="round" points="'+pts+'"/>';
 s+='<line x1="'+X0+'" y1="205" x2="'+X1+'" y2="205" stroke="#d62828" stroke-width="5"/>';
 for(var i=0;i<=10;i++){s+='<line x1="'+(X0+i*pm)+'" y1="198" x2="'+(X0+i*pm)+'" y2="212" stroke="#d62828" stroke-width="2"/><text x="'+(X0+i*pm)+'" y="230" font-size="12" text-anchor="middle" fill="#555">'+i+' m</text>'}
 var lw=lam*pm;if(lw>20){var cx=X0+lw/4;s+='<line x1="'+cx+'" y1="'+(cy-A-6)+'" x2="'+(cx+lw)+'" y2="'+(cy-A-6)+'" stroke="#d62828" stroke-width="3"/><text x="'+(cx+lw/2)+'" y="'+(cy-A-14)+'" font-size="13" font-weight="700" fill="#d62828" text-anchor="middle">\u03bb = '+f(lam,2)+' m</text>'}
 s+='<line x1="360" y1="'+cy+'" x2="360" y2="'+(cy-A)+'" stroke="#059669" stroke-width="3" opacity=".0"/></svg>';
 document.getElementById('rsv').innerHTML=s;
 document.getElementById('rt').innerHTML='\u03bb = 300 \u00f7 '+f(fr,1).replace(',0','')+' = <b>'+f(lam,2)+' m</b>. In 10 metri ci stanno <b>'+f(n,1)+'</b> onde. Muovi l\'ampiezza: l\'onda diventa pi\u00f9 alta o pi\u00f9 bassa, ma il numero di onde non cambia.'}
var rs=document.getElementById('rfs');rs.oninput=draw;rs.onchange=draw;var ra=document.getElementById('ras');ra.oninput=draw;ra.onchange=draw;
var bs=m.getElementsByTagName('button');for(var i=0;i<bs.length;i++){if(bs[i].className==='pr')bs[i].onclick=function(){rs.value=Math.round(+this.getAttribute('data-f'));draw();document.getElementById('rf').textContent=f(+this.getAttribute('data-f'),1).replace(',0','')}}
draw();
function open(){m.className='spm on';m.scrollTop=0}
document.getElementById('spmx').onclick=function(){m.className='spm'};m.onclick=function(e){if(e.target===m)m.className='spm'};
var SET={1:1,2:1,3:1,4:1,5:1};
var tries=0,t=setInterval(function(){tries++;var pages=document.querySelectorAll('.page');
 if(pages.length>1&&document.querySelectorAll('.row').length>0){clearInterval(t);
  var im=document.createElement('img');im.src='fig_onda.jpg';im.alt='Onda: cresta, ventre, ampiezza, lunghezza';
  im.style.cssText='position:absolute;z-index:1;pointer-events:none;background:#fff;left:7.5%;top:'+(312/14.13)+'%;width:87%;height:'+(236/14.13)+'%';pages[1].appendChild(im);
  var x=new XMLHttpRequest();x.open('GET','data.json');x.onreadystatechange=function(){
   if(x.readyState!==4)return;var d;try{d=JSON.parse(x.responseText)}catch(e){return}var PH=d.ph||{},H=841.89;
   for(var i=0;i<d.quizzes.length;i++){var q=d.quizzes[i];if(!SET[q.id])continue;var p=q.hy[0],ph=PH[p]||H,b=document.createElement('div');b.className='spq';
    b.style.top=((ph-q.hy[1]-22)/ph*100).toFixed(3)+'%';b.innerHTML='\u1f4a1 Onde: spiegazione interattiva';
    b.onclick=function(e){if(e&&e.stopPropagation)e.stopPropagation();open()};pages[p].appendChild(b)}};x.send()}
 else if(tries>100)clearInterval(t)},300);
})();
