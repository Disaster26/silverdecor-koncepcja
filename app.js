(function(){
  var top=document.getElementById('top'),burger=document.getElementById('burger'),staly=top.dataset.staly==='1';
  function pas(){if(!staly)top.classList.toggle('pas',window.scrollY>40)}
  pas();window.addEventListener('scroll',pas,{passive:true});
  burger.addEventListener('click',function(){var o=top.classList.toggle('otw');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')});
  document.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('otw');burger.setAttribute('aria-expanded','false')})});

  // zdjęcia: karuzela na głównej albo siatka w Realizacjach
  var tor=document.getElementById('tor'),siatka=document.getElementById('siatka'),kont=tor||siatka;
  var fig=kont?[].slice.call(kont.querySelectorAll('figure')):[],licz=document.getElementById('licz');
  function widoczne(){return fig.filter(function(f){return !f.hidden})}
  var odswiez=function(){if(licz)licz.textContent=widoczne().length+' zdjęć'};
  var ruch=false;
  if(tor){
    var pst=document.getElementById('postep');
    var krok=function(){var f=widoczne()[0];return f?f.getBoundingClientRect().width+parseFloat(getComputedStyle(tor).columnGap||20):300};
    odswiez=function(){var w=tor.scrollWidth-tor.clientWidth,p=w>0?tor.scrollLeft/w:0,proc=Math.min(1,tor.clientWidth/tor.scrollWidth);pst.style.width=(proc*100)+'%';pst.style.left=(p*(1-proc)*100)+'%';licz.textContent=widoczne().length+' zdjęć'};
    tor.addEventListener('scroll',odswiez,{passive:true});window.addEventListener('resize',odswiez);
    document.getElementById('dalej').addEventListener('click',function(){tor.scrollBy({left:krok(),behavior:'smooth'})});
    document.getElementById('wstecz').addEventListener('click',function(){tor.scrollBy({left:-krok(),behavior:'smooth'})});
    var x0=0,s0=0,wcis=false;
    tor.addEventListener('mousedown',function(e){wcis=true;ruch=false;x0=e.pageX;s0=tor.scrollLeft;e.preventDefault()});
    window.addEventListener('mousemove',function(e){if(!wcis)return;var d=e.pageX-x0;if(Math.abs(d)>5){ruch=true;tor.classList.add('ciag')}tor.scrollLeft=s0-d});
    window.addEventListener('mouseup',function(){if(!wcis)return;wcis=false;tor.classList.remove('ciag')});
  }
  document.querySelectorAll('.filtry button').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.filtry button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    var f=b.dataset.f;fig.forEach(function(el){el.hidden=!(f==='wszystko'||el.dataset.k===f)});if(tor)tor.scrollLeft=0;odswiez()})});
  if(kont)odswiez();

  // podgląd zdjęć
  var lb=document.getElementById('lb');
  if(lb&&fig.length){
    var lbi=lb.querySelector('img'),lbp=lb.querySelector('.podp'),akt=0;
    var pokaz=function(i){var v=widoczne();akt=(i+v.length)%v.length;var b=v[akt].querySelector('button');lbi.src=b.dataset.duze;lbi.alt=v[akt].querySelector('img').alt;lbp.textContent=v[akt].querySelector('figcaption').textContent};
    fig.forEach(function(f){f.querySelector('button').addEventListener('click',function(e){if(ruch){e.preventDefault();return}pokaz(widoczne().indexOf(f));lb.classList.add('otw');document.body.style.overflow='hidden'})});
    var zamknij=function(){lb.classList.remove('otw');document.body.style.overflow=''};
    lb.querySelector('.zam').addEventListener('click',zamknij);
    lb.querySelector('.pop').addEventListener('click',function(){pokaz(akt-1)});
    lb.querySelector('.nas').addEventListener('click',function(){pokaz(akt+1)});
    lb.addEventListener('click',function(e){if(e.target===lb)zamknij()});
    document.addEventListener('keydown',function(e){if(!lb.classList.contains('otw'))return;if(e.key==='Escape')zamknij();if(e.key==='ArrowLeft')pokaz(akt-1);if(e.key==='ArrowRight')pokaz(akt+1)});
    var tx=0;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
    lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)pokaz(akt+(d<0?1:-1))});
  }

  // formularz pokazowy (wysyłka po uruchomieniu na docelowym hostingu)
  var f=document.getElementById('formularz');
  if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('komunikat').classList.add('jest')});
})();
