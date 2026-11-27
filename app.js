(function(){
  var top=document.getElementById('top'),burger=document.getElementById('burger');
  function pas(){top.classList.toggle('pas',window.scrollY>40)}
  pas();window.addEventListener('scroll',pas,{passive:true});
  burger.addEventListener('click',function(){var o=top.classList.toggle('otw');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')});
  document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('otw');burger.setAttribute('aria-expanded','false')})});

  // galeria: filtr, strzałki, przeciąganie myszą, postęp
  var tor=document.getElementById('tor'),fig=[].slice.call(tor.querySelectorAll('figure')),licz=document.getElementById('licz'),pst=document.getElementById('postep');
  function widoczne(){return fig.filter(function(f){return !f.hidden})}
  function krok(){var f=widoczne()[0];return f?f.getBoundingClientRect().width+parseFloat(getComputedStyle(tor).columnGap||20):300}
  function odswiez(){var w=tor.scrollWidth-tor.clientWidth,p=w>0?tor.scrollLeft/w:0,ile=widoczne().length,proc=Math.min(1,tor.clientWidth/tor.scrollWidth);pst.style.width=(proc*100)+'%';pst.style.left=(p*(1-proc)*100)+'%';licz.textContent=ile+' zdjęć'}
  tor.addEventListener('scroll',odswiez,{passive:true});window.addEventListener('resize',odswiez);
  document.getElementById('dalej').addEventListener('click',function(){tor.scrollBy({left:krok(),behavior:'smooth'})});
  document.getElementById('wstecz').addEventListener('click',function(){tor.scrollBy({left:-krok(),behavior:'smooth'})});
  document.querySelectorAll('.filtry button').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.filtry button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    var f=b.dataset.f;fig.forEach(function(el){el.hidden=!(f==='wszystko'||el.dataset.k===f)});tor.scrollLeft=0;odswiez()})});
  var x0=0,s0=0,ruch=false,wcis=false;
  tor.addEventListener('mousedown',function(e){wcis=true;ruch=false;x0=e.pageX;s0=tor.scrollLeft;e.preventDefault()});
  window.addEventListener('mousemove',function(e){if(!wcis)return;var d=e.pageX-x0;if(Math.abs(d)>5){ruch=true;tor.classList.add('ciag')}tor.scrollLeft=s0-d});
  window.addEventListener('mouseup',function(){if(!wcis)return;wcis=false;tor.classList.remove('ciag')});
  odswiez();

  // podgląd zdjęć
  var lb=document.getElementById('lb'),lbi=lb.querySelector('img'),lbp=lb.querySelector('.podp'),akt=0;
  function pokaz(i){var v=widoczne();akt=(i+v.length)%v.length;var b=v[akt].querySelector('button');lbi.src=b.dataset.duze;lbi.alt=v[akt].querySelector('img').alt;lbp.textContent=v[akt].querySelector('figcaption').textContent}
  fig.forEach(function(f){f.querySelector('button').addEventListener('click',function(e){if(ruch){e.preventDefault();return}pokaz(widoczne().indexOf(f));lb.classList.add('otw');document.body.style.overflow='hidden'})});
  function zamknij(){lb.classList.remove('otw');document.body.style.overflow=''}
  lb.querySelector('.zam').addEventListener('click',zamknij);
  lb.querySelector('.pop').addEventListener('click',function(){pokaz(akt-1)});
  lb.querySelector('.nas').addEventListener('click',function(){pokaz(akt+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)zamknij()});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('otw'))return;if(e.key==='Escape')zamknij();if(e.key==='ArrowLeft')pokaz(akt-1);if(e.key==='ArrowRight')pokaz(akt+1)});
  var tx=0;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)pokaz(akt+(d<0?1:-1))});

  // formularz pokazowy
  var f=document.getElementById('formularz');
  f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('komunikat').classList.add('jest')});
})();
