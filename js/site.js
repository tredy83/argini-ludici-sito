/* Argini Ludici - menu per schermi piccoli e elenco eventi (assets/js/eventi.js) */
(function(){
  var b=document.getElementById('burger'),m=document.getElementById('mnav');
  function close(){if(!m)return;m.classList.remove('open');b.setAttribute('aria-expanded','false');}
  if(b&&m){
    b.addEventListener('click',function(){
      var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');
    });
    m.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a'))close();});
    addEventListener('keydown',function(e){if(e.key==='Escape')close();});
    addEventListener('resize',function(){if(innerWidth>1180)close();});
  }

  var box=document.getElementById('eventi-lista');
  if(!box||!window.EVENTI||!window.EVENTI.length)return;
  var oggi=new Date();oggi.setHours(0,0,0,0);
  var mesi=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
  var giorni=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
  window.EVENTI.map(function(e){return {e:e,d:new Date(e.data+'T00:00:00')};})
    .filter(function(x){return !isNaN(x.d)&&x.d>=oggi;})
    .sort(function(a,c){return a.d-c.d;})
    .forEach(function(x,i){
      var e=x.e,card=document.createElement('article');card.className='card ev rv';card.style.setProperty('--d',(i*.1)+'s');
      var d=document.createElement('div');d.className='d';
      var n=document.createElement('b');n.textContent=x.d.getDate();
      var s=document.createElement('span');s.textContent=mesi[x.d.getMonth()];
      d.appendChild(n);d.appendChild(s);
      var t=document.createElement('div'),h=document.createElement('h3');h.textContent=e.titolo||'Serata di gioco';
      var p=document.createElement('p');
      p.textContent=giorni[x.d.getDay()]+(e.ora?' · ore '+e.ora:'')+(e.luogo?' · '+e.luogo:'');
      t.appendChild(h);t.appendChild(p);
      if(e.link&&/^https:\/\//.test(e.link)){
        var a=document.createElement('a');a.className='btn red';a.href=e.link;a.target='_blank';a.rel='noopener';a.textContent='Prenota';t.appendChild(a);
      }
      card.appendChild(d);card.appendChild(t);box.appendChild(card);
    });
})();
