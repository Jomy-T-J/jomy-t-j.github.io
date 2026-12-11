/* nav.js - mobile menu + dropdown */
(function(){
  var t=document.querySelector('.nav-toggle'),l=document.querySelector('.nav-links');
  if(!t||!l)return;
  t.addEventListener('click',function(){var o=l.classList.toggle('open');t.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');});
  document.querySelectorAll('.nav-dropdown-toggle').forEach(function(a){
    a.addEventListener('click',function(e){
      if(window.innerWidth<=1100){var p=a.parentElement;if(!p.classList.contains('open')){e.preventDefault();p.classList.add('open');}}
    });
  });
  l.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
    if(a.classList.contains('nav-dropdown-toggle')&&window.innerWidth<=1100&&!a.parentElement.classList.contains('open'))return;
    l.classList.remove('open');t.classList.remove('open');t.setAttribute('aria-expanded','false');});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){l.classList.remove('open');t.classList.remove('open');}});
})();
