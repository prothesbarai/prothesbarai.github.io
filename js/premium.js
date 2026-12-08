(function(){
  var d=document,R=d.documentElement,nav=d.getElementById('nav'),btn=d.getElementById('menuBtn'),links=d.getElementById('links'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var bar=d.createElement('div');bar.className='pbar';d.body.appendChild(bar);var tk=false;
  function sc(){if(tk)return;tk=true;requestAnimationFrame(function(){var h=R.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';nav.classList.toggle('on',scrollY>12);tk=false})}
  sc();addEventListener('scroll',sc,{passive:true});
  /* theme */
  var tg=d.getElementById('tg');if(tg)tg.addEventListener('click',function(){
    var cur=R.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'),n=cur==='dark'?'light':'dark';
    R.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}});
  /* menu + dropdowns */
  btn.addEventListener('click',function(){var o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  d.querySelectorAll('.dd>button').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var p=b.parentNode,o=p.classList.contains('open');d.querySelectorAll('.dd.open').forEach(function(x){x.classList.remove('open')});if(!o)p.classList.add('open')})});
  d.addEventListener('click',function(){d.querySelectorAll('.dd.open').forEach(function(x){x.classList.remove('open')})});
  links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
  var y=d.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
  /* spotlight */
  d.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.item,.pc');if(c){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});
  /* live preview modal */
  var dg=d.getElementById('dlg');
  if(dg){var fr=dg.querySelector('iframe'),tt=dg.querySelector('strong'),op=dg.querySelector('.op');
    d.addEventListener('click',function(e){var b=e.target.closest('[data-live]');if(b){tt.textContent=b.getAttribute('data-t');fr.src=b.getAttribute('data-live');op.href=b.getAttribute('data-live');dg.showModal()}if(e.target.closest('.cl')||e.target===dg)dg.close()});
    dg.addEventListener('close',function(){fr.src='about:blank'})}
  /* typed */
  var ty=d.getElementById('typed');if(ty){var w=ty.getAttribute('data-w').split('|'),i=0,j=0,del=false;
    if(rm){ty.textContent=w[0]}else(function t(){var s=w[i];ty.textContent=s.slice(0,j);if(!del&&j===s.length){del=true;return setTimeout(t,1600)}if(del&&j===0){del=false;i=(i+1)%w.length}j+=del?-1:1;setTimeout(t,del?35:70)})()}
  /* counters */
  var cn=d.querySelectorAll('[data-n]');
  /* reveal */
  if('IntersectionObserver' in window&&!rm){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add('in');
      if(el.hasAttribute('data-n')){var n=+el.getAttribute('data-n'),s=el.getAttribute('data-s')||'',t0=performance.now();(function f(t){var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0)}
      io.unobserve(el)}})},{threshold:.12,rootMargin:'0px 0px -40px'});
    d.querySelectorAll('main h2,.eb,.sub,.prose,.facts,.qr,.steps li,.chip,.shot,.faq details,.item,.pc,.stat,.tl li,.stack>div,.pill').forEach(function(el){var p=el.parentNode,k=[].indexOf.call(p.children,el);el.style.transitionDelay=Math.min(k,6)*70+'ms';el.classList.add('rv');io.observe(el)});
    cn.forEach(function(el){io.observe(el)});
  }else cn.forEach(function(el){el.textContent=el.getAttribute('data-n')+(el.getAttribute('data-s')||'')});
  /* neural net hero canvas */
  var cv=d.getElementById('net');
  if(cv&&!rm){var x=cv.getContext('2d'),P=[],W,H,vis=true,N=innerWidth<700?26:52;
    function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}rs();addEventListener('resize',rs);
    for(var k=0;k<N;k++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35});
    new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
    (function a(){if(vis){x.clearRect(0,0,W,H);var c=getComputedStyle(R).getPropertyValue('--ac').trim()||'#0bceaf';x.fillStyle=c;x.strokeStyle=c;
      for(var i=0;i<N;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.globalAlpha=.8;x.beginPath();x.arc(p.x,p.y,1.8,0,6.3);x.fill();
        for(var j=i+1;j<N;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,dd=dx*dx+dy*dy;if(dd<14400){x.globalAlpha=(1-dd/14400)*.35;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}}
      requestAnimationFrame(a)})()}
})();

(function(){document.querySelectorAll('.ctabs').forEach(function(f){var bs=f.querySelectorAll('.tabs button'),ps=f.querySelectorAll('.pane');bs.forEach(function(b,i){b.addEventListener('click',function(){bs.forEach(function(x,j){x.setAttribute('aria-selected',j===i?'true':'false');ps[j].hidden=j!==i})})})})})();
