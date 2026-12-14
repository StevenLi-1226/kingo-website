(function(){
  function init(){
    var banner=document.getElementById('cookieBanner');
    if(!banner) return;
    var lang=document.documentElement.lang||'en';
    var text=document.getElementById('cookieText');
    if(text) text.innerHTML='We use cookies to improve your experience and understand how our site is used. By clicking "Accept all", you consent to the use of cookies. Read our <a href="/'+lang+'/privacy/">Privacy Policy</a>.';
    var choice=null;
    try{choice=localStorage.getItem('kingo_cookie_consent');}catch(e){}
    if(!choice) banner.classList.add('show');
    var save=function(v){ try{localStorage.setItem('kingo_cookie_consent',v);}catch(e){} banner.classList.remove('show'); };
    var acc=document.getElementById('cookieAccept'), rej=document.getElementById('cookieReject');
    if(acc) acc.addEventListener('click',function(){save('accepted');});
    if(rej) rej.addEventListener('click',function(){save('rejected');});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
