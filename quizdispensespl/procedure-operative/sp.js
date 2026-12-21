(function(){
var css='.spm{display:none;position:fixed;left:0;top:0;right:0;bottom:0;z-index:50;background:rgba(15,23,42,.72);overflow:auto;-webkit-overflow-scrolling:touch}.spm.on{display:block}'
+'.spm .box{background:#fff;max-width:900px;margin:12px auto;border-radius:10px;padding:14px 16px 22px;color:#1f2937;font:15px/1.45 Helvetica,Arial,sans-serif}'
+'.spm h2{margin:0 0 6px;font-size:19px;color:#1e3a8a}.spm h3{margin:14px 0 4px;font-size:16px;color:#1e3a8a}.spm p{margin:6px 0}'
+'.spm .x{float:right;font:inherit;font-size:14px;border:0;border-radius:6px;padding:6px 12px;background:#1e3a8a;color:#fff}'
+'.spm .k{background:#eef2ff;border-left:4px solid #1e3a8a;padding:8px 10px;margin:8px 0;border-radius:4px}.spm .tl{background:#fff7e6;border-left:4px solid #f59e0b;padding:8px 10px;margin:8px 0;border-radius:4px}'
+'.spm table{border-collapse:collapse;width:100%;margin:8px 0}.spm td,.spm th{border:1px solid #cbd5e1;padding:7px 8px;text-align:center}.spm th{background:#1e3a8a;color:#fff}.spm tr.hl td{background:#fff3cd;font-weight:700}'
+'.spm .wg{background:#f7f9fc;border:2px solid #1e3a8a;border-radius:10px;padding:10px 12px;margin:10px 0}.spm .wg input[type=range]{width:100%;margin:4px 0 6px}.spm .wg svg{width:100%;height:auto;display:block;background:#fff;border:1px solid #d8dce4;border-radius:8px}'
+'.spm .vd{border-radius:8px;padding:9px 11px;margin:8px 0 2px;background:#fed7aa}.spq{position:absolute;right:6px;z-index:5;background:#fbbf24;color:#1f2937;font:700 12px/1.2 Helvetica,Arial,sans-serif;padding:6px 10px;border-radius:14px;box-shadow:0 1px 4px rgba(0,0,0,.3);cursor:pointer}';
var st=document.createElement('style');st.appendChild(document.createTextNode(css));document.head.appendChild(st);
function f(x,n){return (Math.round(x*Math.pow(10,n))/Math.pow(10,n)).toFixed(n).replace('.',',')}
var rows='',A=[15,30,45,60,70];
for(var i=0;i<A.length;i++){var c=Math.cos(A[i]*Math.PI/180),n=1/c;rows+='<tr'+(A[i]==60||A[i]==45?' class="hl"':'')+'><td>'+A[i]+'°</td><td>× '+f(Math.sqrt(n),2)+'</td><td>'+f(n,2)+'</td></tr>'}
var m=document.createElement('div');m.className='spm';m.id='spm';
m.innerHTML='<div class="box"><button class="x" id="spmx">Chiudi ✕</button><h2>Velocità di stallo in virata</h2>'
+'<div class="tl"><b>L\'idea:</b> in virata l\'ala deve sostenere più del peso dell\'aliante (a 60° il doppio). Per farlo serve più portanza, quindi la velocità sotto la quale stalla <b>aumenta</b>.</div>'
+'<h3>Moltiplicatore della velocità di stallo (aria standard, virata coordinata a quota costante)</h3>'
+'<table><tr><th>Inclinazione</th><th>Moltiplicatore della Vs</th><th>Fattore di carico</th></tr>'+rows+'</table>'
+'<p><b>Vs in virata = Vs in volo rettilineo × moltiplicatore.</b> Il moltiplicatore è la radice quadrata del fattore di carico: √n, con n = 1 / cos(inclinazione).</p>'
+'<div class="k">Da ricordare: <b>45° → × 1,19</b> (+19%) · <b>60° → × 1,41</b> (+41%, n = 2). Il peso apparente invece cresce con n: a 60° senti il doppio del tuo peso.</div>'
+'<div class="wg"><div><b>Prova tu:</b> inserisci la tua Vs in volo rettilineo e muovi l\'inclinazione.</div>'
+'<p>Vs 1 g (km/h): <input type="number" id="spv" value="60" min="30" max="120" style="width:70px;font-size:16px"></p>'
+'<p>Inclinazione: <b id="spa"></b>°</p><input type="range" id="spr" min="0" max="75" value="45" step="5">'
+'<div id="spg"></div><div class="vd" id="spt"></div></div>'
+'<h3>Applicazione tipica (quiz Q16)</h3>'
+'<p>È possibile una virata coordinata a 60° con velocità 1,3 Vs? A 60° la nuova Vs è <b>1,41 Vs</b>. Se voli a 1,3 Vs sei <b>sotto</b> la velocità di stallo di quella virata, quindi l\'aliante stalla. Risposta: no, perché andrebbe in stallo.</p>'
+'<h3>Perché è la radice quadrata?</h3>'
+'<p>La portanza cresce col <b>quadrato</b> della velocità. Se serve n volte la portanza, basta una velocità √n volte più alta: il quadrato di √n è proprio n.</p></div>';
document.body.appendChild(m);
function draw(){var a=+document.getElementById('spr').value,v=+document.getElementById('spv').value||60;
 document.getElementById('spa').textContent=a;
 var X=function(d){return 40+d/75*300},Y=function(k){return 270-(k-1)*150};
 var s='<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial,sans-serif"><line x1="40" y1="270" x2="345" y2="270" stroke="#555"/><line x1="40" y1="20" x2="40" y2="270" stroke="#555"/>';
 var k,p='';for(k=0;k<=75;k+=3){p+=X(k)+','+Y(1/Math.sqrt(Math.cos(k*Math.PI/180)))+' '}
 s+='<polyline points="'+p+'" fill="none" stroke="#1e3a8a" stroke-width="3"/>';
 for(k=0;k<=75;k+=15)s+='<text x="'+X(k)+'" y="288" font-size="11" text-anchor="middle" fill="#555">'+k+'°</text>';
 for(k=1;k<=2;k+=0.5)s+='<text x="36" y="'+(Y(k)+4)+'" font-size="11" text-anchor="end" fill="#555">×'+f(k,1)+'</text><line x1="40" y1="'+Y(k)+'" x2="345" y2="'+Y(k)+'" stroke="#eef1f6"/>';
 var mm=1/Math.sqrt(Math.cos(a*Math.PI/180));
 s+='<circle cx="'+X(a)+'" cy="'+Y(mm)+'" r="8" fill="#f59e0b" stroke="#333" stroke-width="2"/><text x="'+(X(a)-10)+'" y="'+(Y(mm)-12)+'" font-size="13" font-weight="700" text-anchor="end" fill="#1e3a8a">× '+f(mm,2)+'</text></svg>';
 document.getElementById('spg').innerHTML=s;
 document.getElementById('spt').innerHTML='A <b>'+a+'°</b> la Vs diventa <b>'+f(v*mm,0)+' km/h</b> (da '+f(v,0)+'). Fattore di carico <b>'+f(mm*mm,2)+'</b>: il peso apparente è '+f(mm*mm,2)+' volte il normale.'}
document.getElementById('spr').oninput=draw;document.getElementById('spr').onchange=draw;document.getElementById('spv').oninput=draw;draw();
function open(){m.className='spm on';m.scrollTop=0}
document.getElementById('spmx').onclick=function(){m.className='spm'};m.onclick=function(e){if(e.target===m)m.className='spm'};
var SOLV={62:[33,300,320,700,700],63:[34,300,245,700,625],64:[35,300,170,700,450],67:[37,200,175,790,430],68:[38,200,140,790,415],69:[39,190,165,800,410]},OV={},ANS={};
function SOL(d,pages){
 for(var i=0;i<d.quizzes.length;i++){var id=d.quizzes[i].id,v=SOLV[id];if(!v)continue;
  var im=document.createElement('img');im.src='sol_'+id+'.jpg';im.alt='Soluzione';
  im.style.cssText='position:absolute;z-index:1;display:none;pointer-events:none;left:'+(v[1]/10)+'%;top:'+(v[2]/14.13)+'%;width:'+((v[3]-v[1])/10)+'%;height:'+((v[4]-v[2])/14.13)+'%;background:#fff';
  pages[v[0]-1].appendChild(im);OV[id]=im}
 document.addEventListener('click',function(e){var b=e.target;while(b&&b!==document&&!(b.className&&typeof b.className==='string'&&(' '+b.className+' ').indexOf(' row ')>-1))b=b.parentNode;
  if(!b||b===document)return;var qi=+b.getAttribute('data-q');var q=d.quizzes[qi];if(!q)return;ANS[q.id]=1;if(OV[q.id])OV[q.id].style.display='block'},true);
 var rs=document.getElementById('rs');if(rs)rs.addEventListener('click',function(){ANS={};for(var k in OV)OV[k].style.display='none'});
 var al=document.getElementById('alw');if(al)al.addEventListener('change',function(){for(var k in OV)OV[k].style.display=(al.checked||ANS[k])?'block':'none'});
}
var SET={15:1,16:1,31:1,41:1};
var tries=0,t=setInterval(function(){tries++;var pages=document.querySelectorAll('.page');
 if(pages.length>0&&document.querySelectorAll('.row').length>0){clearInterval(t);var x=new XMLHttpRequest();x.open('GET','data.json');x.onreadystatechange=function(){
  if(x.readyState!==4)return;var d;try{d=JSON.parse(x.responseText)}catch(e){return}var PH=d.ph||{},H=841.89;
  for(var i=0;i<d.quizzes.length;i++){var q=d.quizzes[i];if(!SET[q.id])continue;var p=q.hy[0],ph=PH[p]||H,b=document.createElement('div');b.className='spq';
   b.style.top=((ph-q.hy[1]-22)/ph*100).toFixed(3)+'%';b.innerHTML='💡 Stallo in virata: tabella e spiegazione';
   b.onclick=function(e){if(e&&e.stopPropagation)e.stopPropagation();open()};pages[p].appendChild(b)}SOL(d,pages)};x.send()}
 else if(tries>100)clearInterval(t)},300);
})();
