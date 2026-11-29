(function(){
  var d=document,R=d.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
  if(rm)return;
  /* click burst */
  var c=d.createElement('canvas');c.id='fx';c.setAttribute('aria-hidden','true');d.body.appendChild(c);
  var x=c.getContext('2d'),P=[],run=false,W,H,dp=Math.min(devicePixelRatio||1,2);
  function rs(){W=innerWidth;H=innerHeight;c.width=W*dp;c.height=H*dp;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dp,0,0,dp,0,0)}rs();addEventListener('resize',rs);
  function loop(){
    x.clearRect(0,0,W,H);
    for(var i=P.length-1;i>=0;i--){var p=P[i];
      if(p.ring){p.r+=3.2;p.l-=.05;x.globalAlpha=Math.max(p.l,0);x.strokeStyle=p.c;x.lineWidth=2;x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.stroke()}
      else{p.x+=p.vx;p.y+=p.vy;p.vy+=.09;p.vx*=.97;p.l-=.024;x.globalAlpha=Math.max(p.l,0);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill()}
      if(p.l<=0)P.splice(i,1)}
    if(P.length)requestAnimationFrame(loop);else{run=false;x.clearRect(0,0,W,H)}
  }
  d.addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('input,textarea,select,iframe,.tm'))return;
    var ac=getComputedStyle(R).getPropertyValue('--ac').trim()||'#0bceaf',cs=[ac,'#5b8cff','#b07cff','#ffd479'];
    P.push({ring:1,x:e.clientX,y:e.clientY,r:4,l:1,c:ac});
    for(var i=0;i<16;i++){var a=Math.random()*6.3,s=2+Math.random()*4.5;P.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1,l:1,c:cs[i%4],r:1.6+Math.random()*2.2})}
    if(!run){run=true;requestAnimationFrame(loop)}
  },{passive:true});
  if(!fine)return;
  /* cursor aura + 3D tilt */
  var ax=0,ay=0,qa=false;
  d.addEventListener('pointermove',function(e){ax=e.clientX;ay=e.clientY;if(!qa){qa=true;requestAnimationFrame(function(){R.style.setProperty('--cx',ax+'px');R.style.setProperty('--cy',ay+'px');qa=false})}
    var t=e.target.closest&&e.target.closest('.item,.pc,.stat,.photo');
    if(t){var r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5,m=t.classList.contains('photo')?7:4;
      t.style.transition='transform .12s ease-out';t.style.transform='perspective(900px) rotateX('+(-py*m).toFixed(2)+'deg) rotateY('+(px*m).toFixed(2)+'deg) translateY(-4px)'}
  },{passive:true});
  d.addEventListener('pointerout',function(e){var t=e.target.closest&&e.target.closest('.item,.pc,.stat,.photo');if(t&&!t.contains(e.relatedTarget)){t.style.transition='transform .5s cubic-bezier(.2,.7,.2,1)';t.style.transform=''}});
})();
