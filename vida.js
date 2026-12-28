(function(){
var d=document,cab=d.querySelector('.cab');
function s(){cab.classList.toggle('bajo',scrollY>40)}addEventListener('scroll',s,{passive:true});s();
var e=d.querySelector('.escala');
if(e){var b=e.querySelectorAll('button'),q=function(x){return d.getElementById(x)};
  b.forEach(function(n){n.onclick=function(){b.forEach(function(m){m.setAttribute('aria-pressed',m===n)});
    var v=n.dataset;q('pl-e').textContent=v.e;q('pl-c').textContent=v.c;q('pl-n').textContent=v.n;q('pl-t').textContent=v.t}})}
var P=d.getElementById('pedido');
if(P){var L=[],A=d.querySelectorAll('.ag');
  var ver=function(){A.forEach(function(b){var si=L.indexOf(b.dataset.n)>-1;b.setAttribute('aria-pressed',si);b.textContent=si?'Agregado':'Agregar'});P.hidden=!L.length;d.body.classList.toggle('con-pedido',!!L.length);
    d.getElementById('cuenta').textContent=L.length===1?'1 elegido':L.length+' elegidos';
    d.getElementById('enviar').href='https://wa.me/'+P.dataset.tel+'?text='+encodeURIComponent('Hola, me interesa:\n- '+L.join('\n- ')+'\n¿Me pasan disponibilidad y precio?');
    try{sessionStorage.setItem('pedido',JSON.stringify(L))}catch(e){}};
  try{L=JSON.parse(sessionStorage.getItem('pedido'))||[]}catch(e){}
  A.forEach(function(b){b.onclick=function(){var i=L.indexOf(b.dataset.n);i>-1?L.splice(i,1):L.push(b.dataset.n);ver()}});
  d.getElementById('vaciar').onclick=function(){L=[];ver()};ver()}
var U=d.getElementById('fauto');
if(U)U.onsubmit=function(v){v.preventDefault();var m=U.v.value.trim();window.open('https://wa.me/'+U.dataset.tel+'?text='+encodeURIComponent('Hola, quiero '+U.q.value+' '+U.t.value+(m?': '+m:'')+'.'),'_blank','noopener')};
if(!('IntersectionObserver' in window))return;
var o=new IntersectionObserver(function(l){l.forEach(function(v){if(v.isIntersecting){o.unobserve(v.target);v.target.classList.remove('tapada')}})},{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('main figure').forEach(function(n){if(n.getBoundingClientRect().top<innerHeight)return;n.classList.add('tapada');o.observe(n)});
})();
