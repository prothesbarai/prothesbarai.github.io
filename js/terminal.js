(function(){
  var D={"email": "engr.prothes@gmail.com", "help": [["help", "show this list"], ["whoami", "who is Prothes"], ["about", "what I bring to a team"], ["experience", "career progression"], ["skills", "tech stack"], ["projects", "apps and tools"], ["packages", "open-source packages"], ["education", "education and training"], ["certificates", "verified certificates"], ["contact", "how to reach me"], ["links", "all my profiles"], ["resume", "request my CV"], ["hire", "email me right now"], ["open <page>", "go to a page, e.g. open tools"], ["theme", "toggle dark or light mode"], ["ls", "list all pages"], ["neofetch", "quick summary"], ["speed", "live page performance"], ["qr", "open my QR code"], ["joke", "a developer joke"], ["banner", "ASCII banner"], ["effects", "list special effects"], ["clear", "clear the screen"]], "welcome": ["Welcome! This is Prothes Barai's interactive portfolio terminal.", "Type <<help>> or tap a command below. Tab autocompletes, the up arrow shows history.", "Recruiters: try <<whoami>>, <<experience>> or <<hire>>."], "chips": ["help", "whoami", "experience", "skills", "projects", "contact", "hire", "matrix", "confetti", "fireworks", "party", "hacker", "spotlight", "reset"], "fx": [["matrix", "digital rain over the page"], ["snow", "falling snow"], ["confetti", "confetti cannons"], ["fireworks", "fireworks show"], ["warp", "starfield warp speed"], ["trail", "rainbow cursor trail"], ["party", "disco colors + confetti"], ["spotlight", "flashlight follows your cursor"], ["hacker", "green terminal theme"], ["glitch", "glitch the page"], ["shake", "earthquake"], ["spin", "barrel roll"], ["accent <color>", "recolor the site: pink, violet, gold..."], ["reset", "undo all effects"]], "whoami": ["Prothes Barai", "Senior Software Engineer @ PaiNest · Founder, PSBM Labs", "Flutter · Go (Golang) · Python · AI/ML · Dhaka, Bangladesh", "Open to full-time, remote and relocation roles."], "about": ["What I bring to a team:", "  • End-to-end ownership of mobile products, from architecture to store release", "  • Clean architecture: Provider + Repository pattern with clear UI, logic and data layers", "  • Offline-first apps with Hive caching and reliable REST API sync", "  • Push notifications (FCM), deep linking and QR-scan deep linking", "  • Go backend development: REST APIs, authentication, MySQL and Firebase", "  • Python for ML model training, product-based search and automation", "  • Package-level thinking: documented, reusable libraries other teams can adopt", "  • Mentoring and clear communication, built from 2+ years of teaching"], "experience": ["Apr 2025 – Present  Senior Software Engineer — PaiNest, Dhaka", "Ongoing  Founder, PSBM Labs — Software company", "2023 – 2025  ICT Lecturer and IT Trainer — WSB Academy, Barisal", "Details: [about page](@pages/about.html)"], "skills": ["Flutter: Dart, Provider, Repository Pattern, Hive, Push Notifications (FCM), Deep Linking, QR Scan Deep Linking, Android, iOS", "Backend (Go): REST APIs, Authentication, Clean Project Structure, MySQL, JSON", "Firebase: Authentication, Realtime Database, Firestore, Analytics, Crashlytics, FCM", "Python and AI/ML: Kaggle model training, product-based search, automation, OpenCV, TensorFlow", "Databases: MySQL, SQLite, Firebase, Hive", "Web: HTML5, CSS3, JavaScript, Bootstrap 5, WordPress", "Mobile languages: Kotlin, Java, Dart, Android Studio", "Practices: Agile, Git, GitHub, Testing, Debugging, Performance Optimization", "Also: C, C++, Unreal Engine, Figma, VS Code, PHP, Node.js"], "projects": ["• [PaiNest Super App (Paikaree)](https://play.google.com/store/apps/details?id=com.paikaree.bd) — Flutter · Provider · Hive · Go API · Firebase", "• [PaiMerchant](https://play.google.com/store/apps/details?id=com.paikaree.paimerchant) — Flutter · Provider · Hive · Go API", "• [Text Studio](https://play.google.com/store/apps/dev?id=5400973174111764815) — Flutter · AdMob", "• DailyShield — Flutter · ML Kit", "• Wash Room Management — HTML · CSS · JavaScript", "• Virtual Assistant Robot — Python · PyAudio · PyWiki", "• [Gaming Express Pro](https://gamingexpresspro.com/) — WordPress · WooCommerce", "• [PSBM Labs](https://psbmlabs.github.io/) — Software company", "All projects: <<open projects>>   Live tools: <<open tools>>"], "packages": ["• [unified_analytics_kit](https://github.com/psbmlabs/unified_analytics_kit) — Open source · Flutter · Dart", "• [payflow](https://github.com/psbmlabs/payflow) — Open source · Flutter"], "education": ["2022  B.Sc. in Computer Science and Engineering — Barisal Information Technology College", "2024  Gaming Software Development — MSB Academy", "2022 – 2023  Android Software Development — Bongo Academy", "2020 – 2021  Professional Web Design — Pixel IT Institute"], "certs": ["• [Cyber Hygiene](https://prothesbarai.github.io/prothesbarai/certificates/Cyber%20Hygiene.pdf)", "• [Deep Learning Fundamentals](https://prothesbarai.github.io/prothesbarai/certificates/Deep%20Learning%20Fundamentals.pdf)", "• [Mobile App Development With Flutter](https://prothesbarai.github.io/collect/web_certificate/alison_flutter.pdf)"], "contact": ["Email   : [engr.prothes@gmail.com](mailto:engr.prothes@gmail.com)", "Email 2 : [developerprothes16@gmail.com](mailto:developerprothes16@gmail.com)", "Phone   : [+880 1317-818826](tel:+8801317818826)", "WhatsApp: [wa.me/8801317818826](https://wa.me/8801317818826)", "LinkedIn: [prothesbarai](https://bd.linkedin.com/in/prothesbarai)", "Or just type <<hire>>"], "links": ["• [Portfolio](https://prothesbarai.github.io/)", "• [PSBM Labs](https://psbmlabs.github.io/)", "• [GitHub](https://github.com/prothesbarai)", "• [LinkedIn](https://bd.linkedin.com/in/prothesbarai)", "• [Google Play](https://play.google.com/store/apps/dev?id=5400973174111764815)", "• [TryHackMe](https://tryhackme.com/p/engr.prothes)", "• [YouTube](https://www.youtube.com/@developerprothes)", "• [Facebook](https://www.facebook.com/engr.prothes/)"], "neofetch": ["prothes@portfolio", "----------------", "Role     : Senior Software Engineer", "Company  : PaiNest", "Stack    : Flutter, Go, Python, Firebase", "Packages : unified_analytics_kit, payflow", "Location : Dhaka, Bangladesh", "Status   : Open to opportunities"]},d=document,sc=d.currentScript||d.querySelector('script[src*="terminal.js"]'),root=new URL('../',sc.src).href;
  var U=function(u){return u.charAt(0)==='@'?root+u.slice(1):u};
  var b=d.createElement('button');b.className='tm-fab';b.type='button';b.setAttribute('aria-label','Open interactive terminal');b.setAttribute('aria-expanded','false');b.innerHTML='<span>&gt;_</span>';
  var tip=d.createElement('div');tip.className='tm-tip';tip.textContent='Recruiters: try my terminal';
  var p=d.createElement('div');p.className='tm';p.setAttribute('role','dialog');p.setAttribute('aria-label','Interactive portfolio terminal');p.hidden=true;
  p.innerHTML='<div class="tm-h"><i></i><i></i><i></i><span>prothes@portfolio: ~</span><button type="button" class="tm-x" aria-label="Close terminal">&times;</button></div><div class="tm-b" role="log"></div><div class="tm-c"></div><label class="tm-i"><span>$</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"></label>';
  d.body.appendChild(b);d.body.appendChild(tip);d.body.appendChild(p);
  var out=p.querySelector('.tm-b'),inp=p.querySelector('input'),chips=p.querySelector('.tm-c'),H=[],hi=0;
  function parse(s){
    var f=d.createDocumentFragment(),re=/\[([^\]]+)\]\(([^)]+)\)|<<([^>]+)>>/g,i=0,m;
    while((m=re.exec(s))){
      if(m.index>i)f.appendChild(d.createTextNode(s.slice(i,m.index)));
      var a=d.createElement('a');
      if(m[3]){a.textContent=m[3];a.href='#';a.className='tm-cmd';a.setAttribute('data-c',m[3])}
      else{a.textContent=m[1];a.href=U(m[2]);if(m[2].charAt(0)!=='@'&&m[2].indexOf('mailto:')!==0){a.target='_blank';a.rel='noopener'}}
      f.appendChild(a);i=re.lastIndex}
    if(i<s.length)f.appendChild(d.createTextNode(s.slice(i)));return f}
  function line(s,c){var e=d.createElement('div');e.className='tm-l'+(c?' '+c:'');e.appendChild(parse(s));out.appendChild(e);out.scrollTop=out.scrollHeight}
  function print(L,c){(typeof L==='string'?[L]:L).forEach(function(x){line(x,c)})}
  var OPEN={home:'index.html',about:'pages/about.html',skills:'pages/skills.html',services:'pages/services.html',projects:'pages/live_projects.html',websites:'pages/website.html',animations:'pages/animation.html',tools:'pages/tools.html',ai:'pages/artificial%20intiligence.html',certificates:'pages/certificate.html',notes:'pages/help.html',faq:'pages/faq.html',contact:'pages/contact.html',blog:'pages/blog.html'};

  /* ===== live effects engine ===== */
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=d.documentElement;
  var cv=d.createElement('canvas');cv.id='tmfx';cv.setAttribute('aria-hidden','true');d.body.appendChild(cv);
  var cx=cv.getContext('2d'),W,Hh,dp=Math.min(devicePixelRatio||1,2),act={},raf=0,lt=0,accSaved=null;
  function sz(){W=innerWidth;Hh=innerHeight;cv.width=W*dp;cv.height=Hh*dp;cv.style.width=W+'px';cv.style.height=Hh+'px';cx.setTransform(dp,0,0,dp,0,0)}sz();addEventListener('resize',sz);
  var rnd=Math.random,COL=['#0bceaf','#5b8cff','#b07cff','#ffd479','#ff6b9d','#4ee3a1'];
  function fx(n,o){if(act[n]){fxStop(n);return false}act[n]=o;o.t0=performance.now();if(o.init)o.init();if(!raf){lt=performance.now();raf=requestAnimationFrame(loop)}return true}
  function fxStop(n){var o=act[n];if(!o)return;if(o.end)o.end();delete act[n];if(!Object.keys(act).length){cancelAnimationFrame(raf);raf=0;cx.clearRect(0,0,W,Hh)}}
  function loop(t){var dt=Math.min((t-lt)/16.7,3);lt=t;cx.clearRect(0,0,W,Hh);cx.globalAlpha=1;
    Object.keys(act).forEach(function(n){var o=act[n];if(!o)return;if(o.dur&&t-o.t0>o.dur&&!o.keep){fxStop(n);return}if(o.step(dt,t)===false)fxStop(n)});
    raf=Object.keys(act).length?requestAnimationFrame(loop):0}
  function setAcc(c){R.style.setProperty('--ac',c);R.style.setProperty('--ac2',c);R.style.setProperty('--ach',c)}
  function clrAcc(){['--ac','--ac2','--ach'].forEach(function(k){R.style.removeProperty(k)})}
  function burst(o,x,y,n,sp){for(var i=0;i<n;i++){var a=rnd()*6.283,s=sp*(.3+rnd());o.p.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:COL[i%6],r:1.5+rnd()*2})}}
  var FX={
    matrix:function(){return fx('matrix',{dur:22000,init:function(){this.n=Math.ceil(W/16);this.h=[];this.s=[];for(var i=0;i<this.n;i++){this.h.push(-rnd()*40);this.s.push(.18+rnd()*.35)}},
      step:function(dt){cx.font='15px ui-monospace,monospace';for(var i=0;i<this.n;i++){var hd=this.h[i];for(var k=0;k<22;k++){var r=hd-k;if(r<0)continue;cx.fillStyle=k?'rgba(0,255,102,'+(1-k/22)*.85+')':'#e8fff0';cx.fillText(String.fromCharCode(0x30A0+((i*7+Math.floor(r)*13)%90)),i*16,r*16)}this.h[i]+=this.s[i]*dt;if(this.h[i]*16>Hh+350)this.h[i]=-rnd()*30}}})},
    snow:function(){return fx('snow',{dur:60000,init:function(){this.f=[];for(var i=0;i<140;i++)this.f.push({x:rnd()*W,y:rnd()*Hh,r:1+rnd()*3,v:.6+rnd()*1.4,p:rnd()*6})},
      step:function(dt,t){cx.fillStyle='#fff';cx.globalAlpha=.85;this.f.forEach(function(f){f.y+=f.v*dt;f.x+=Math.sin(t/900+f.p)*.5;if(f.y>Hh){f.y=-5;f.x=rnd()*W}cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.3);cx.fill()})}})},
    confetti:function(){return fx('confetti',{init:function(){this.p=[];for(var i=0;i<170;i++){var left=i%2,a=(left?-1:-1)*(.9+rnd()*.5)*(left?1:-1);var ang=left?-(.9+rnd()*.7):-(2.3-rnd()*.7),s=9+rnd()*9;this.p.push({x:left?0:W,y:Hh,vx:Math.cos(ang)*s,vy:Math.sin(ang)*s,r:rnd()*6,vr:(rnd()-.5)*.3,c:COL[i%6],w:6+rnd()*6,h:3+rnd()*4})}},
      step:function(dt){var self=this;this.p=this.p.filter(function(q){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=.3*dt;q.vx*=.99;q.r+=q.vr;if(q.y>Hh+30)return false;cx.save();cx.translate(q.x,q.y);cx.rotate(q.r);cx.fillStyle=q.c;cx.fillRect(-q.w/2,-q.h/2,q.w,q.h);cx.restore();return true});if(!this.p.length)return false}})},
    fireworks:function(){return fx('fireworks',{dur:8000,keep:1,init:function(){this.r=[];this.p=[];this.n=0},
      step:function(dt,t){var o=this;if(t-o.t0<o.dur&&t-o.n>550){o.n=t;o.r.push({x:W*(.15+rnd()*.7),y:Hh,ty:Hh*(.15+rnd()*.35),v:9+rnd()*3})}
        o.r=o.r.filter(function(q){q.y-=q.v*dt;cx.fillStyle='#fff';cx.globalAlpha=1;cx.fillRect(q.x,q.y,2,8);if(q.y<=q.ty){burst(o,q.x,q.y,70,6);return false}return true});
        o.p=o.p.filter(function(q){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=.06*dt;q.vx*=.985;q.l-=.014*dt;if(q.l<=0)return false;cx.globalAlpha=q.l;cx.fillStyle=q.c;cx.beginPath();cx.arc(q.x,q.y,q.r,0,6.3);cx.fill();return true});
        if(t-o.t0>o.dur&&!o.r.length&&!o.p.length)return false}})},
    warp:function(){return fx('warp',{dur:10000,init:function(){this.s=[];for(var i=0;i<240;i++)this.s.push({x:(rnd()-.5)*W,y:(rnd()-.5)*Hh,z:rnd()*W})},
      step:function(dt){var o=this,cxx=W/2,cyy=Hh/2;cx.strokeStyle='#cfe3ff';o.s.forEach(function(s){var pz=s.z;s.z-=9*dt;if(s.z<=1){s.x=(rnd()-.5)*W;s.y=(rnd()-.5)*Hh;s.z=W;pz=W}var x1=cxx+s.x/pz*W*.5,y1=cyy+s.y/pz*W*.5,x2=cxx+s.x/s.z*W*.5,y2=cyy+s.y/s.z*W*.5;cx.globalAlpha=Math.min(1,(W-s.z)/W+.15);cx.lineWidth=1+(1-s.z/W)*2;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke()})}})},
    trail:function(){var pts=[],h=0,mv=function(e){h=(h+6)%360;pts.push({x:e.clientX,y:e.clientY,l:1,h:h})};
      return fx('trail',{keep:1,init:function(){addEventListener('pointermove',mv,{passive:true})},end:function(){removeEventListener('pointermove',mv)},
      step:function(dt){pts=pts.filter(function(q){q.l-=.03*dt;if(q.l<=0)return false;cx.globalAlpha=q.l;cx.fillStyle='hsl('+q.h+',90%,60%)';cx.beginPath();cx.arc(q.x,q.y,7*q.l,0,6.3);cx.fill();return true})}})},
    party:function(){FX.confetti();setTimeout(function(){if(act.party)FX.confetti()},1800);R.classList.add('tm-party');var h=0;
      return fx('party',{dur:8000,init:function(){},end:function(){R.classList.remove('tm-party');if(accSaved)setAcc(accSaved);else clrAcc()},step:function(dt){h=(h+3*dt)%360;setAcc('hsl('+h+',85%,58%)')}})}
  };
  var spot=null,spm=function(e){R.style.setProperty('--sx',e.clientX+'px');R.style.setProperty('--sy',e.clientY+'px')};
  function toggleSpot(){if(spot){spot.remove();spot=null;removeEventListener('pointermove',spm);return false}spot=d.createElement('div');spot.className='tm-spot';d.body.appendChild(spot);addEventListener('pointermove',spm,{passive:true});return true}
  function timed(cls,ms){R.classList.add(cls);setTimeout(function(){R.classList.remove(cls)},ms)}
  function resetAll(){Object.keys(act).forEach(fxStop);if(spot)toggleSpot();['tm-party','tm-glitch','tm-shake','tm-spin'].forEach(function(c){R.classList.remove(c)});R.removeAttribute('data-fx');accSaved=null;clrAcc()}
  var ACC={teal:'#0bceaf',pink:'#ff4d8d',violet:'#8b5cf6',orange:'#ff8a3d',blue:'#3b82f6',gold:'#f5b301',red:'#ef4444',lime:'#84cc16'};
  var JOKES=['Why do programmers prefer dark mode? Because light attracts bugs.','There are 10 kinds of people: those who understand binary and those who do not.','A SQL query walks into a bar, walks up to two tables and asks: "Can I join you?"','It works on my machine. Ship the machine.','Flutter developers never lie. They just setState().','To understand recursion, you must first understand recursion.','I would tell you a UDP joke, but you might not get it.','Go developers do not fear errors. They just check them. Everywhere.'];
  var T0=performance.now();
  function motion(){if(rm){print('Visual effects are off because your device prefers reduced motion.','err');return false}return true}
  var E=function(fn,msg,off){return function(){if(!motion())return;var on=fn();print(on===false?off:msg,'ok')}};
  var C={
    help:function(){print(['Portfolio commands:'].concat(D.help.map(function(h){return '  <<'+h[0]+'>>  '+h[1]}),['','Special effects (live on this page):'],D.fx.map(function(h){return '  <<'+h[0]+'>>  '+h[1]}),['','Tip: Tab autocompletes, ↑ shows history. Run <<reset>> to undo all effects.']))},
    whoami:function(){print(D.whoami)},about:function(){print(D.about)},skills:function(){print(D.skills)},
    experience:function(){print(D.experience)},projects:function(){print(D.projects)},packages:function(){print(D.packages)},
    education:function(){print(D.education)},certificates:function(){print(D.certs)},contact:function(){print(D.contact)},
    links:function(){print(D.links)},ls:function(){print(Object.keys(OPEN).map(function(k){return '<<open '+k+'>>'}).join('  '))},
    neofetch:function(){print(D.neofetch)},
    resume:function(){print('Opening the CV request form...');window.open('https://forms.gle/kbL1ise1a4drt4Yq5','_blank','noopener')},
    hire:function(){print('Opening your mail app to contact Prothes...','ok');setTimeout(function(){location.href='mailto:'+D.email+'?subject='+encodeURIComponent('Job opportunity for Prothes Barai')},500)},
    open:function(a){var k=(a[0]||'').toLowerCase();if(OPEN[k]){print('Opening '+k+'...','ok');setTimeout(function(){location.href=U('@'+OPEN[k])},350)}else print('Usage: open <'+Object.keys(OPEN).join('|')+'>','err')},
    theme:function(a){var R=d.documentElement,cur=R.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'),n=(a[0]==='dark'||a[0]==='light')?a[0]:(cur==='dark'?'light':'dark');R.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}print('Theme set to '+n,'ok')},

    matrix:E(FX.matrix,'Entering the Matrix... run <<matrix>> again to exit.','Matrix closed.'),
    snow:E(FX.snow,'Let it snow! Run <<snow>> again to stop.','Snow stopped.'),
    confetti:E(FX.confetti,'Congratulations! 🎉','' ),
    fireworks:E(FX.fireworks,'Fireworks for 8 seconds...',''),
    warp:E(FX.warp,'Engaging warp speed... run <<warp>> again to stop.','Warp disengaged.'),
    trail:E(FX.trail,'Rainbow cursor trail on. Move your mouse! Run <<trail>> again to stop.','Trail off.'),
    party:E(FX.party,'Party mode! 🥳 Colors will return to normal in a few seconds.','Party over.'),
    spotlight:function(){var on=toggleSpot();print(on?'Spotlight on. Move your cursor to explore. Run <<spotlight>> again to turn it off.':'Spotlight off.','ok')},
    hacker:function(){var on=R.getAttribute('data-fx')!=='hacker';if(on)R.setAttribute('data-fx','hacker');else R.removeAttribute('data-fx');print(on?'Hacker mode enabled. Run <<hacker>> again to disable.':'Hacker mode disabled.','ok')},
    glitch:function(){if(!motion())return;timed('tm-glitch',2600);print('Reality is glitching...','ok')},
    shake:function(){if(!motion())return;timed('tm-shake',1500);print('Earthquake!','ok')},
    spin:function(){if(!motion())return;timed('tm-spin',1300);print('Doing a barrel roll!','ok')},
    accent:function(a){var k=(a[0]||'').toLowerCase();if(!k||!ACC[k]){print(['Usage: accent <color>','Colors: '+Object.keys(ACC).map(function(c){return '<<accent '+c+'>>'}).join('  ')]);return}accSaved=k==='teal'?null:ACC[k];if(k==='teal')clrAcc();else setAcc(ACC[k]);print('Accent color changed to '+k+'.','ok')},
    reset:function(){resetAll();print('All effects reset.','ok')},
    effects:function(){print(['Special effects (they run live on this page):'].concat(D.fx.map(function(h){return '  <<'+h[0]+'>>  '+h[1]})))},
    date:function(){print(new Date().toString())},
    echo:function(a){print(a.join(' ')||'')},
    pwd:function(){print('/home/prothes/portfolio'+location.pathname)},
    joke:function(){print(JOKES[Math.floor(rnd()*JOKES.length)])},
    coffee:function(){print(['Brewing... ☕','Done. Hire me and the next coffee is on me. Type <<hire>>.'])},
    banner:function(){print([' ____  ____   ___ _____ _   _ _____ ____ ','|  _ \\|  _ \\ / _ \\_   _| | | | ____/ ___|','| |_) | |_) | | | || | | |_| |  _| \\___ \\','|  __/|  _ <| |_| || | |  _  | |___ ___) |','|_|   |_| \\_\\\\___/ |_| |_| |_|_____|____/ ','Senior Software Engineer · Flutter · Go · Python'])},
    history:function(){print(H.length?H.map(function(h,i){return (i+1)+'  '+h}):'No commands yet.')},
    uptime:function(){print('You have been here for '+Math.round((performance.now()-T0)/1000)+' seconds.')},
    qr:function(){print('Opening my QR code...');window.open(root+'img/qr.webp','_blank','noopener')},
    speed:function(){var n=performance.getEntriesByType('navigation')[0],r=performance.getEntriesByType('resource'),kb=0;r.forEach(function(x){kb+=x.transferSize||0});
      print(['Page performance (live):',n?'  DOM ready : '+Math.round(n.domContentLoadedEventEnd)+' ms':'','n'?'  Loaded    : '+(n?Math.round(n.loadEventEnd):'?')+' ms':'','  Transferred: ~'+Math.round(kb/1024)+' KB in '+r.length+' requests','  No frameworks, no jQuery, system fonts only.'].filter(Boolean))},
    clear:function(){out.innerHTML=''},exit:function(){close()},
    sudo:function(a){var j=a.join(' ');if(j.indexOf('rm -rf')>-1){if(!rm)timed('tm-glitch',2600);print(['Deleting everything...','Just kidding. Nice try! Everything is safe. 😄'],'err');return}if(j.indexOf('hire')>-1){print(['[sudo] password for recruiter: ********','Access granted. Excellent decision.'],'ok');C.hire()}else print('prothes is not in the sudoers file. This incident will be reported.','err')}
  };
  function run(v){
    v=v.trim();if(!v)return;var ec=d.createElement('div');ec.className='tm-l tm-echo';var sp=d.createElement('span');sp.className='tm-p';sp.textContent='$ ';ec.appendChild(sp);ec.appendChild(d.createTextNode(v));out.appendChild(ec);out.scrollTop=out.scrollHeight;H.push(v);hi=H.length;
    var a=v.split(/\s+/),n=a.shift().toLowerCase();
    if(C[n])C[n](a);else print('command not found: '+n.replace(/[<>\[\]]/g,'')+'. Type <<help>> to see commands.','err')}
  function open(){p.hidden=false;requestAnimationFrame(function(){p.classList.add('on')});b.setAttribute('aria-expanded','true');tip.classList.remove('on');inp.focus();if(!out.children.length)welcome()}
  function close(){p.classList.remove('on');b.setAttribute('aria-expanded','false');setTimeout(function(){p.hidden=true},200)}
  function welcome(){print(D.welcome)}
  chips.innerHTML=D.chips.map(function(c){return '<button type="button" data-c="'+c+'">'+c+'</button>'}).join('');
  p.addEventListener('click',function(e){
    var t=e.target.closest('[data-c]');if(t){e.preventDefault();run(t.getAttribute('data-c'));inp.focus()}
    if(e.target.closest('.tm-x'))close()});
  b.addEventListener('click',function(){p.hidden?open():close()});
  inp.addEventListener('keydown',function(e){
    if(e.key==='Enter'){run(inp.value);inp.value=''}
    else if(e.key==='ArrowUp'){if(hi>0){hi--;inp.value=H[hi]||''}e.preventDefault()}
    else if(e.key==='ArrowDown'){if(hi<H.length){hi++;inp.value=H[hi]||''}e.preventDefault()}
    else if(e.key==='Tab'){e.preventDefault();var v=inp.value.toLowerCase(),a=v.split(' ');
      if(a.length===1){var m=Object.keys(C).filter(function(k){return k.indexOf(v)===0});if(m.length===1)inp.value=m[0]+(m[0]==='open'||m[0]==='sudo'?' ':'');else if(m.length>1)print(m.join('  '))}
      else if(a[0]==='accent'){var ao=Object.keys(ACC).filter(function(k){return k.indexOf(a[1])===0});if(ao.length===1)inp.value='accent '+ao[0]}else if(a[0]==='open'){var o=Object.keys(OPEN).filter(function(k){return k.indexOf(a[1])===0});if(o.length===1)inp.value='open '+o[0]}}
    else if(e.key==='Escape')close()});
  d.addEventListener('keydown',function(e){
    if(e.key==='`'&&!/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||''))){e.preventDefault();p.hidden?open():close()}
    else if(e.key==='Escape'&&!p.hidden)close()});
  try{if(!sessionStorage.getItem('tmtip')){setTimeout(function(){if(p.hidden){tip.classList.add('on');setTimeout(function(){tip.classList.remove('on')},7000)}sessionStorage.setItem('tmtip','1')},4500)}}catch(e){}
  tip.addEventListener('click',open);
})();
