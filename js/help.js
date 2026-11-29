(function(){
  var LOCK={"Cyber Security": "0a140ccf19ccc08d1a00a0dbc99e34fad7c07dcb5e890abd82e30b5bd1d35b52", "Bat Files": "0a140ccf19ccc08d1a00a0dbc99e34fad7c07dcb5e890abd82e30b5bd1d35b52", "Vertual Box Setup": "0a140ccf19ccc08d1a00a0dbc99e34fad7c07dcb5e890abd82e30b5bd1d35b52", "Developer Toolbox": "0a140ccf19ccc08d1a00a0dbc99e34fad7c07dcb5e890abd82e30b5bd1d35b52", "GoLang": "ebd83c3c22040f1d96d13bab861476e47e1a17f9cef0ce81f17f5e6958cd3aad"},WA='https://wa.me/8801317818826?text='+encodeURIComponent('Hello, please share the password for the locked developer notes.');
  var d=document,out=d.getElementById('out'),cats=d.getElementById('cats'),q=d.getElementById('q'),rd=d.getElementById('rd'),lk=d.getElementById('lk'),data=[],cur=0,pend=-1,U={};
  try{U=JSON.parse(sessionStorage.getItem('unl')||'{}')}catch(e){}
  var esc=function(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})};
  var locked=function(n){return !!LOCK[n]&&!U[n]};
  function sha(s){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')})}
  function item(it,cn){
    var h='<details class="doc"><summary>'+(cn?'<em>'+esc(cn)+'</em> ':'')+esc(it.title)+'</summary><div class="doc-b">';
    (it.sections||[]).forEach(function(s){
      if(s.description)h+='<div class="d">'+s.description+'</div>';
      if(s.code)h+='<div class="cb"><button type="button" class="cp">Copy</button><pre><code>'+esc(s.code)+'</code></pre></div>'});
    return h+'</div><div class="doc-f"><button type="button" class="rdv">Reader view</button></div></details>'}
  function render(){
    var t=(q.value||'').trim().toLowerCase(),h='',n=0,hidden=false;
    if(t){
      data.forEach(function(c){if(locked(c.name)){hidden=true;return}c.items.forEach(function(it){if((it.title+' '+JSON.stringify(it.sections||'')).toLowerCase().indexOf(t)>-1){n++;h+=item(it,c.name);if(n%5===0)h+='<div class="ad ad-infeed" data-ad="infeed"></div>'}})});
      h='<h2>Search results</h2><p class="sub">'+n+' note'+(n===1?'':'s')+(hidden?' · locked topics are not searched':'')+'</p>'+(h||'<p class="sub">No notes match your search.</p>')}
    else{
      var c=data[cur];
      h='<h2>'+esc(c.name)+'</h2><p class="sub">'+c.items.length+' notes</p>'+c.items.map(function(it,i){return item(it)+((i+1)%5===0&&i<c.items.length-1?'<div class="ad ad-infeed" data-ad="infeed"></div>':'')}).join('')}
    out.innerHTML=h;
    cats.querySelectorAll('button').forEach(function(b,i){b.classList.toggle('on',!t&&i===cur);b.classList.toggle('lck',locked(data[i].name))});
    if(window.PB_mountAds)PB_mountAds(out)}
  function pick(i){
    if(locked(data[i].name)){pend=i;d.getElementById('lkn').textContent=data[i].name;var e=d.getElementById('lke');e.hidden=true;d.getElementById('lki').value='';lk.showModal();d.getElementById('lki').focus();return}
    cur=i;q.value='';render();window.scrollTo({top:out.getBoundingClientRect().top+scrollY-90,behavior:'smooth'})}
  function build(){cats.innerHTML=data.map(function(c){return'<button type="button">'+esc(c.name)+' <span>'+c.items.length+'</span></button>'}).join('');render()}
  cats.addEventListener('click',function(e){var b=e.target.closest('button');if(b)pick([].indexOf.call(cats.children,b))});
  q.addEventListener('input',render);
  /* only one note open at a time, so the page never grows too long */
  out.addEventListener('toggle',function(e){if(e.target.open)out.querySelectorAll('details.doc[open]').forEach(function(x){if(x!==e.target)x.open=false})},true);
  out.addEventListener('click',function(e){
    if(e.target.className==='cp'){var c=e.target.parentNode.querySelector('code').textContent,b=e.target;
      (navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)}).catch(function(){})}
    if(e.target.className==='rdv'){var dt=e.target.closest('details'),r=d.getElementById('rdb');d.getElementById('rdt').textContent=dt.querySelector('summary').textContent;r.innerHTML=dt.querySelector('.doc-b').innerHTML;rd.showModal()}});
  rd.addEventListener('click',function(e){if(e.target===rd||e.target.closest('.rdx'))rd.close();var b=e.target.closest('.cp');if(b){var c=b.parentNode.querySelector('code').textContent;if(navigator.clipboard)navigator.clipboard.writeText(c).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)})}});
  d.getElementById('lkf').addEventListener('submit',function(e){
    e.preventDefault();var name=data[pend].name,v=d.getElementById('lki').value;
    if(!(window.crypto&&crypto.subtle)){alert('Unlocking needs a secure (https) connection.');return}
    sha(v).then(function(hx){if(hx===LOCK[name]){U[name]=1;try{sessionStorage.setItem('unl',JSON.stringify(U))}catch(x){}lk.close();cur=pend;q.value='';render()}else{var er=d.getElementById('lke');er.hidden=false;lk.classList.remove('shake');void lk.offsetWidth;lk.classList.add('shake')}})});
  lk.addEventListener('click',function(e){if(e.target===lk||e.target.closest('.lkx'))lk.close()});
  d.getElementById('lkw').href=WA;
  fetch('../document.json').then(function(r){return r.json()}).then(function(j){data=j;
    var i=0;while(i<data.length&&locked(data[i].name))i++;cur=i<data.length?i:0;build()}).catch(function(){out.innerHTML='<p class="sub">Could not load the notes. Please try again later.</p>'});
})();
