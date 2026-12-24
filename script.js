(function(){
  var header=document.querySelector('header.site');
  if(header&&!header.classList.contains('solid')){
    var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>40);};
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  }
  var toggle=document.querySelector('.menu-toggle');
  if(toggle&&header){toggle.addEventListener('click',function(){
    var open=header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded',open?'true':'false');
  });}
  var track=document.querySelector('.carousel');
  if(track){
    var step=function(){var c=track.querySelector('.outfit-card');return c?c.offsetWidth+22:340;};
    var prev=document.querySelector('[data-carousel-prev]');
    var next=document.querySelector('[data-carousel-next]');
    if(prev)prev.addEventListener('click',function(){track.scrollBy({left:-step(),behavior:'smooth'});});
    if(next)next.addEventListener('click',function(){track.scrollBy({left:step(),behavior:'smooth'});});
  }
})();
