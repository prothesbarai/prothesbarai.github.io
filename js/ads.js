/* ===== AD SETTINGS (edit here) =====
   1) client: your AdSense publisher id, e.g. "ca-pub-1234567890123456"
   2) slots: the ad-unit id of each placement ("top", "rail", "infeed", "bottom")
   3) preview: true shows empty ad boxes so you can check the layout; keep false on the live site. */
(function(){
  var C=window.PB_ADS=Object.assign({client:"",preview:false,slots:{top:"",rail:"",infeed:"",bottom:""}},window.PB_ADS||{});
  function mount(el){
    var k=el.getAttribute('data-ad');
    if(el.hidden||!el.offsetParent){el.hidden=true;return}
    if(C.client&&C.slots[k]){
      el.classList.add('live');
      el.innerHTML='<span class="ad-l">Advertisement</span><ins class="adsbygoogle" style="display:block" data-ad-client="'+C.client+'" data-ad-slot="'+C.slots[k]+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}
    }else if(C.preview){el.classList.add('prev');el.innerHTML='<span class="ad-l">Advertisement</span><div>Ad space &middot; '+k+'</div>'}
    else el.hidden=true;
  }
  window.PB_mountAds=function(r){(r||document).querySelectorAll('[data-ad]:not(.live):not(.prev)').forEach(function(e){if(!e.hidden)mount(e)})};
  if(C.client){var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+C.client;document.head.appendChild(s)}
  window.PB_mountAds();
})();
