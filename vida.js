(function(){
var d=document,cab=d.querySelector('.cab');
function s(){cab.classList.toggle('bajo',scrollY>40)}addEventListener('scroll',s,{passive:true});s();
var e=d.querySelector('.escala');
if(e){var b=e.querySelectorAll('button'),q=function(x){return d.getElementById(x)};
  b.forEach(function(n){n.onclick=function(){b.forEach(function(m){m.setAttribute('aria-pressed',m===n)});
    var v=n.dataset;q('pl-e').textContent=v.e;q('pl-c').textContent=v.c;q('pl-n').textContent=v.n;q('pl-t').textContent=v.t}})}
var Z=d.querySelector('.grilla');
if(Z){var F=d.querySelectorAll('.filtros button'),fil=function(r){var hay=false;F.forEach(function(x){if(x.dataset.f===r)hay=true});if(!hay)r='';F.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f===r)});d.querySelectorAll('.grilla article').forEach(function(t){t.hidden=!!r&&t.dataset.r!==r});return r},
  ir=function(){if(fil(location.hash.slice(1)))d.getElementById('venta').scrollIntoView()};
  F.forEach(function(x){x.onclick=function(){fil(x.dataset.f);history.replaceState(null,'',x.dataset.f?'#'+x.dataset.f:location.pathname+location.search)}});addEventListener('hashchange',ir);ir();}
var U=d.getElementById('fauto');
if(U)U.onsubmit=function(v){v.preventDefault();var m=U.v.value.trim();window.open('https://wa.me/'+U.dataset.tel+'?text='+encodeURIComponent('Hola, quiero '+U.q.value+' '+U.t.value+(m?': '+m:'')+'.'),'_blank','noopener')};
if(!('IntersectionObserver' in window))return;
var o=new IntersectionObserver(function(l){l.forEach(function(v){if(v.isIntersecting){o.unobserve(v.target);v.target.classList.remove('tapada')}})},{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('main figure').forEach(function(n){if(n.getBoundingClientRect().top<innerHeight)return;n.classList.add('tapada');o.observe(n)});
})();
