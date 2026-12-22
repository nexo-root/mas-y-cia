(function(){
var d=document,cab=d.querySelector('.cab');
function s(){cab.classList.toggle('bajo',scrollY>40)}addEventListener('scroll',s,{passive:true});s();
var e=d.querySelector('.escala');
if(e){var b=e.querySelectorAll('button'),q=function(x){return d.getElementById(x)};
  b.forEach(function(n){n.onclick=function(){b.forEach(function(m){m.setAttribute('aria-pressed',m===n)});
    var v=n.dataset;q('pl-e').textContent=v.e;q('pl-c').textContent=v.c;q('pl-n').textContent=v.n;q('pl-t').textContent=v.t}})}
if(!('IntersectionObserver' in window))return;
var o=new IntersectionObserver(function(l){l.forEach(function(v){if(v.isIntersecting){o.unobserve(v.target);v.target.classList.remove('tapada')}})},{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('main figure').forEach(function(n){if(n.getBoundingClientRect().top<innerHeight)return;n.classList.add('tapada');o.observe(n)});
})();
