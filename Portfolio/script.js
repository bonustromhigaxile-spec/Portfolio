// Copy buttons
var toast = document.getElementById('toast'), tt;
function say(m){
  toast.textContent = m;
  toast.classList.add('show');
  clearTimeout(tt);
  tt = setTimeout(function(){ toast.classList.remove('show') }, 1800);
}
document.querySelectorAll('[data-copy]').forEach(function(b){
  b.addEventListener('click', function(){
    var t = b.getAttribute('data-copy');
    function fallback(){
      var a = document.createElement('textarea');
      a.value = t; a.style.position = 'fixed'; a.style.opacity = '0';
      document.body.appendChild(a); a.select();
      try { document.execCommand('copy'); say('Copied'); }
      catch(e){ say('Copy failed. Select the text instead.'); }
      a.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(t).then(function(){ say('Copied') }, fallback);
    } else { fallback(); }
  });
});

// Highlight current section in nav
var links = document.querySelectorAll('nav a');
if ('IntersectionObserver' in window){
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (e.isIntersecting){
        links.forEach(function(l){
          l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(function(s){ io.observe(s) });
}

// Footer year
document.getElementById('yr').textContent = new Date().getFullYear();