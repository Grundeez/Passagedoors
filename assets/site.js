// Mobile menu + click-to-load YouTube (keeps pages fast; no tracking until play).
document.addEventListener('DOMContentLoaded',function(){
  var t=document.querySelector('.nav-toggle'),n=document.querySelector('.nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});}
  document.querySelectorAll('[data-yt]').forEach(function(b){
    b.addEventListener('click',function(){
      var id=b.getAttribute('data-yt'),f=document.createElement('iframe');
      var l=b.getAttribute('data-list');
      f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0'+(l?'&list='+encodeURIComponent(l):'');
      f.title=b.getAttribute('aria-label')||'YouTube video';
      f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen=true;b.parentNode.replaceChild(f,b);
    });
  });
});
