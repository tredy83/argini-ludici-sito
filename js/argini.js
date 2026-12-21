(function(){
'use strict';
var d=document,de=d.documentElement;
function $(s,r){return (r||d).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* reveal */
var rv=$$('.rv');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(function(el){io.observe(el)});
}else rv.forEach(function(el){el.classList.add('in')});

/* menu */
var b=$('#burger'),m=$('#mnav');
function setMenu(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Chiudi il menu':'Apri il menu');d.body.classList.toggle('noscroll',o)}
if(b&&m){b.addEventListener('click',function(){setMenu(!m.classList.contains('open'))});
 $$('a',m).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
 d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)})}

/* header + river rail */
var hd=$('.hd'),rp=$('#railp'),rb=$('#railboat'),rail=$('#rail'),tick=false;
function onScroll(){tick=false;
 var y=window.scrollY||de.scrollTop,h=de.scrollHeight-innerHeight,p=h>0?Math.min(1,Math.max(0,y/h)):0;
 if(hd)hd.classList.toggle('sc',y>20);
 if(rp)rp.style.strokeDashoffset=1000-1000*p;
 if(rb&&rail)rb.style.top=(p*(rail.clientHeight-40))+'px';
}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* d20 */
var die=$('#d20'),num=$('#d20n'),bub=$('#bubble'),busy=false,bt;
var MSG={1:'Uh-oh… un 1! Anche gli eroi inciampano.',20:'20! Colpo critico: la serata sarà leggendaria!'};
var GEN=['Ottimo tiro! Ci vediamo al tavolo.','Il Dungeon Master sorride…','Bel tiro! Prenota un posto per le serate.','Il dado ha parlato: si gioca!','Quasi un colpo critico!','Ogni storia inizia da un tavolo.'];
function confetti(){if(reduce||!tbl)return;var c=['#c8553a','#e3a22f','#3f9f99','#7a4a8a','#5b8c3a','#e58aa0'];
 for(var i=0;i<34;i++){var s=d.createElement('i');s.className='conf';s.style.left=(40+Math.random()*20)+'%';s.style.top=(52+Math.random()*10)+'%';s.style.background=c[i%c.length];
  s.style.setProperty('--dx',(Math.random()*360-180)+'px');s.style.setProperty('--dr',(Math.random()*720-360)+'deg');s.style.animationDelay=(Math.random()*.15)+'s';tbl.appendChild(s);
  (function(n){setTimeout(function(){n.remove()},1900)})(s)}}
function roll(){if(busy||!die)return;busy=true;if(window.SFX)SFX.play('dice');die.classList.remove('roll');void die.getBBox();die.classList.add('roll');
 var n=0,t=setInterval(function(){num.textContent=1+Math.floor(Math.random()*20);if(++n>9){clearInterval(t);
  var r=1+Math.floor(Math.random()*20);num.textContent=r;bub.textContent=MSG[r]||GEN[Math.floor(Math.random()*GEN.length)];bub.classList.add('show');
  if(r===20){confetti();if(window.SFX)SFX.play('crit')}else if(r===1){if(window.SFX)SFX.play('fail')}else if(window.SFX)SFX.play('ok');clearTimeout(bt);bt=setTimeout(function(){bub.classList.remove('show')},3800);busy=false}},90)}
if(die){die.addEventListener('click',roll);die.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();roll()}})}

/* argine tabs */
var TX=[['Protegge.',' L’argine ci difende dal grande fiume. Il nostro tavolo vuole essere un posto sicuro, dove ci si sente accolti.'],
['Fa guardare lontano.',' Dall’argine si vede il grande fiume e tutto il paesaggio attorno: ci piace guardare lontano e immaginare nuove storie.'],
['Unisce.',' L’argine collega paesi e città lungo il fiume. Anche noi vogliamo unire persone e realtà diverse attorno a un tavolo.']];
var asvg=$('#argsvg'),atx=$('#argtext'),atabs=$$('.tabs button'),ai=0,auto=null,userSet=false;
function setArg(i){ai=i;if(asvg)asvg.setAttribute('data-act',i);atabs.forEach(function(t,k){t.setAttribute('aria-pressed',k===i)});
 if(atx){atx.innerHTML='<b></b><span></span>';atx.firstChild.textContent=TX[i][0];atx.lastChild.textContent=TX[i][1]}}
atabs.forEach(function(t,k){t.addEventListener('click',function(){userSet=true;clearInterval(auto);setArg(k)})});
var af=$('#argfig');
if(af&&'IntersectionObserver' in window&&!reduce){new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting&&!userSet&&!auto)auto=setInterval(function(){setArg((ai+1)%3)},4800);
 if(!e.isIntersecting){clearInterval(auto);auto=null}})},{threshold:.4}).observe(af)}

/* track */
var ST=[['L’eroe','Guerriero, maga, ladro, guaritrice: scegli chi vuoi essere.'],
['La storia','Il Dungeon Master apre la scena: un villaggio, un mistero, una porta socchiusa. Cosa vuoi fare?'],
['Le scelte','Si decide insieme, si tira il dado e si scopre cosa succede. Il caso e la fantasia fanno il resto.'],
['Il finale','La partita si chiude, ma l’eroe resta: la prossima volta sarà più forte e la storia riprenderà da qui.']];
var sp=$$('.space'),pawn=$('#pawn'),sb=$('#stepbox'),si=0;
function setStep(i){si=Math.max(0,Math.min(3,i));sp.forEach(function(s,k){s.classList.toggle('cur',k===si)});
 var s=sp[si];if(pawn&&s)pawn.style.transform='translate('+s.getAttribute('data-x')+'px,'+s.getAttribute('data-y')+'px)';
 if(sb){sb.innerHTML='<h3></h3><p></p>';sb.firstChild.textContent=ST[si][0];sb.lastChild.textContent=ST[si][1]}
 var p=$('#prevstep'),n=$('#nextstep');if(p)p.disabled=si===0;if(n)n.textContent=si===3?'Ricomincia ↺':'Avanti →'}
sp.forEach(function(s,k){s.addEventListener('click',function(){setStep(k)});s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();setStep(k)}})});
var pv=$('#prevstep'),nx=$('#nextstep');
if(pv)pv.addEventListener('click',function(){setStep(si-1)});
if(nx)nx.addEventListener('click',function(){setStep(si===3?0:si+1)});
setStep(0);

/* virtues */
var vb=$$('.virt button'),vp=$('#virtpanel');
vb.forEach(function(v){v.addEventListener('click',function(){vb.forEach(function(x){x.setAttribute('aria-pressed',x===v)});
 vp.innerHTML='<h3></h3><p></p>';vp.firstChild.textContent=v.getAttribute('data-t');vp.lastChild.textContent=v.getAttribute('data-p')})});

/* events */
var tk=$('#tickets'),EV=(window.EVENTI||[]).slice();
var MESI=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
if(tk&&EV.length){
 var today=new Date();today.setHours(0,0,0,0);
 EV=EV.filter(function(e){var p=e.data.split('-');return new Date(+p[0],+p[1]-1,+p[2])>=today}).sort(function(a,b){return a.data<b.data?-1:1});
 if(EV.length){tk.innerHTML='';
  EV.forEach(function(e,i){var p=e.data.split('-'),a=d.createElement('article');a.className='ticket rv in';a.style.setProperty('--r',(i%2?1:-1)+'deg');
   var mn=d.createElement('div');mn.className='main';
   var h=d.createElement('h3');h.textContent=e.titolo;mn.appendChild(h);
   var q=d.createElement('p');q.textContent=[e.ora?'ore '+e.ora:'',e.luogo||''].filter(Boolean).join(' · ');mn.appendChild(q);
   var l=d.createElement('a');l.className='btn sm terra';l.href=e.link;l.target='_blank';l.rel='noopener';l.textContent='Prenota';mn.appendChild(l);
   var st=d.createElement('div');st.className='stub';var bb=d.createElement('b');bb.textContent=String(+p[2]);var sp2=d.createElement('span');sp2.textContent=MESI[+p[1]-1];st.appendChild(bb);st.appendChild(sp2);
   a.appendChild(mn);a.appendChild(st);tk.appendChild(a)})}}
})();
