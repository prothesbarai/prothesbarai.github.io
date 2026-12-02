(function(){
  var w=document.getElementById('vflip');if(!w)return;
  var f=w.querySelector('.flip'),t=w.querySelector('.tilt'),on=false,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function flip(v){on=typeof v==='boolean'?v:!on;f.classList.toggle('on',on)}
  f.addEventListener('click',function(){flip()});
  f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}});
  document.querySelectorAll('[data-flip]').forEach(function(b){b.addEventListener('click',function(){flip(b.getAttribute('data-flip')==='back')})});
  if(rm||!matchMedia('(pointer:fine)').matches)return;
  w.addEventListener('pointermove',function(e){var r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    t.style.transform='rotateX('+((.5-y)*10).toFixed(2)+'deg) rotateY('+((x-.5)*12).toFixed(2)+'deg)';
    w.style.setProperty('--gx',(on?100-x*100:x*100).toFixed(1)+'%');w.style.setProperty('--gy',(y*100).toFixed(1)+'%')});
  w.addEventListener('pointerleave',function(){t.style.transform=''});
})();
