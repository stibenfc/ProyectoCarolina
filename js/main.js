(function(){
var hdr=document.getElementById('hdr'),ov=document.getElementById('overlay'),btn=document.getElementById('menuBtn'),txt=document.getElementById('menuTxt');
function setMenu(o){ov.classList.toggle('show',o);hdr.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);ov.setAttribute('aria-hidden',!o);txt.textContent=o?'Cerrar':'Menú';document.body.style.overflow=o?'hidden':''}
btn.onclick=function(){setMenu(!ov.classList.contains('show'))};
ov.querySelectorAll('a').forEach(function(a){a.onclick=function(){setMenu(false)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);closeAllModals()}});
function sc(){hdr.classList.toggle('solid',window.scrollY>window.innerHeight*.8)}
window.addEventListener('scroll',sc,{passive:true});sc();
// galería
var labs=[['g1','Mentalidad'],['g2','Hábitos'],['g3','Propósito'],['g4','Comunidad'],['g5','Lectura'],['g6','Calma']],t=document.getElementById('track'),h='';
for(var k=0;k<2;k++)labs.forEach(function(l){h+='<div class="ph '+l[0]+'"><span>'+l[1]+'</span></div>'});
t.innerHTML=h;
// diagnóstico
var areas=['Claridad','Hábitos','Constancia'];
var Q=[
['Tengo una imagen clara de lo que quiero lograr este año.',0],
['Sé qué pasos concretos me acercan a esa meta.',0],
['Mis hábitos diarios van en la dirección de mis metas.',1],
['Cuando me propongo cambiar algo, lo mantengo más de un mes.',1],
['Después de una mala semana, retomo mi plan con rapidez.',2],
['Termino lo que empiezo aunque pierda la motivación.',2]];
var O=['Casi nunca','A veces','Casi siempre','Siempre'];
var i=0,sc2=[0,0,0],box=document.getElementById('qbox');
function show(){
 if(i>=Q.length)return res();
 box.innerHTML='<div class="prog"><i style="width:'+(i/Q.length*100)+'%"></i></div><div class="q"><p class="note">Pregunta '+(i+1)+' de '+Q.length+'</p><h3>'+Q[i][0]+'</h3><div class="opts">'+O.map(function(o,n){return '<button data-n="'+(n+1)+'">'+o+'</button>'}).join('')+'</div></div>';
 box.querySelectorAll('button').forEach(function(b){b.onclick=function(){sc2[Q[i][1]]+=+b.dataset.n;i++;show()}});
}
function res(){
 var p=sc2.map(function(s){return Math.round(s/8*100)}),low=p.indexOf(Math.min.apply(null,p));
 var tips=['Define con detalle qué quieres y para cuándo. Escríbelo en una frase y revísalo cada semana.','Elige un solo hábito pequeño y hazlo todos los días durante dos semanas antes de sumar otro.','Prepara un plan para tus malas semanas: qué mínimo harás aunque estés cansado.'];
 box.innerHTML='<h3>Tu resultado</h3>'+areas.map(function(a,n){return '<div class="bar"><b><span>'+a+'</span><span>'+p[n]+'%</span></b><div><i data-w="'+p[n]+'"></i></div></div>'}).join('')+'<p><strong>Tu punto de partida: '+areas[low]+'.</strong> '+tips[low]+'</p><p class="note">Es una guía de reflexión, no un diagnóstico clínico.</p><button class="btn" id="again">Repetir</button> <a class="btn ghost" style="color:var(--blue)" href="#programas">Ver programas</a>';
 requestAnimationFrame(function(){box.querySelectorAll('.bar i').forEach(function(e){e.style.width=e.dataset.w+'%'})});
 document.getElementById('again').onclick=function(){i=0;sc2=[0,0,0];show()};
}
show();
// suscripción (sin envío real: conecta tu servicio de correo)
document.getElementById('sub').onclick=function(){
 var e=document.getElementById('em').value,m=document.getElementById('subMsg');
 m.textContent=/\S+@\S+\.\S+/.test(e)?'Gracias, ya estás en la lista.':'Escribe un correo válido para suscribirte.';
};
// modales legales
function closeAllModals(){
 document.querySelectorAll('.legal-modal.open').forEach(function(m){m.classList.remove('open')});
 document.body.style.overflow='';
}
document.querySelectorAll('[data-modal]').forEach(function(el){
 el.addEventListener('click',function(){
  var m=document.getElementById(el.getAttribute('data-modal'));
  if(m){m.classList.add('open');document.body.style.overflow='hidden'}
 });
});
document.querySelectorAll('.legal-modal').forEach(function(m){
 m.addEventListener('click',function(e){
  if(e.target===m||e.target.hasAttribute('data-close'))closeAllModals();
 });
});
// banner de cookies
var banner=document.getElementById('cookieBanner');
var key='ic_cookie_consent';
if(!localStorage.getItem(key)&&banner){banner.classList.add('show')}
var acc=document.getElementById('cookieAccept');
var rej=document.getElementById('cookieReject');
if(acc)acc.onclick=function(){localStorage.setItem(key,'accepted');banner.classList.remove('show')};
if(rej)rej.onclick=function(){localStorage.setItem(key,'rejected');banner.classList.remove('show')};
})();
