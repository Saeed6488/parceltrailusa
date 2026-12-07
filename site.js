(function(){
  var S=window.SITE||{};
  document.querySelectorAll('[data-site]').forEach(function(el){
    var v=S[el.getAttribute('data-site')]||'';
    el.textContent=v;
    if(v.charAt(0)==='[')el.classList.add('todo');
    if(el.tagName==='A'){
      var k=el.getAttribute('data-site');
      if(k==='email')el.href='mailto:'+v;
      if(k==='phone')el.href='tel:'+v.replace(/[^\d+]/g,'');
    }
  });
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
