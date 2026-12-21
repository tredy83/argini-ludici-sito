(function(){
'use strict';
var d=document,de=d.documentElement;
function $(s,r){return (r||d).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches;
var store={get:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
window.__fx=1;

/* ================= SUONI (WebAudio, nessun file) ================= */
var ctx=null,master=null,on=false,nbuf=null;
function ensure(){if(ctx)return true;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 try{ctx=new AC();master=ctx.createGain();master.gain.value=.5;master.connect(ctx.destination);
  nbuf=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);var a=nbuf.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1}catch(e){ctx=null;return false}return true}
function tone(f,t0,dur,type,vol,f2){var o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+dur+.02)}
function noise(t0,dur,freq,q,vol){var s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nbuf;f.type='bandpass';f.frequency.value=freq;f.Q.value=q||1;
 g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t0,Math.random()*.2);s.stop(t0+dur+.02)}
var LIB={
 tap:function(t){noise(t,.05,1400,3,.5);tone(170,t,.09,'sine',.25,90)},
 hover:function(t){tone(990,t,.05,'sine',.035)},
 dice:function(t){for(var i=0;i<9;i++){var tt=t+i*.075+Math.random()*.03;noise(tt,.045,900+Math.random()*1800,4,.45-i*.03);tone(140+Math.random()*60,tt,.06,'triangle',.12)}},
 ok:function(t){tone(392,t,.18,'triangle',.18);tone(523,t+.09,.26,'triangle',.18)},
 crit:function(t){[523,659,784,1047].forEach(function(f,i){tone(f,t+i*.09,.4,'triangle',.2);tone(f*2,t+i*.09,.3,'sine',.05)})},
 fail:function(t){tone(330,t,.5,'sawtooth',.08,110);tone(247,t+.12,.5,'triangle',.12,90)},
 step:function(t){tone(262,t,.12,'square',.05);tone(392,t+.08,.16,'square',.05)},
 whoosh:function(t){var s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nbuf;s.loop=true;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(3200,t+.7);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.25);g.gain.exponentialRampToValueAtTime(.0001,t+.9);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+1)},
 spark:function(t){tone(1320+Math.random()*500,t,.12,'sine',.04)}
};
var lastP={};
window.SFX={on:function(){return on},
 set:function(v){on=!!v;store.set('al_sfx',on?'1':'0');if(on&&ensure()&&ctx.state==='suspended')ctx.resume();var b=$('#sfx');if(b){b.setAttribute('aria-pressed',on);b.classList.toggle('on',on);$('.txt',b).textContent=on?'Effetti: sì':'Effetti: no'}},
 play:function(n){if(!on||!ensure())return;if(ctx.state==='suspended')ctx.resume();var now=ctx.currentTime;if(lastP[n]&&now-lastP[n]<.04)return;lastP[n]=now;try{LIB[n](now+.005)}catch(e){}}};
var sb=$('#sfx');
if(sb)sb.addEventListener('click',function(){SFX.set(!on);if(on)SFX.play('ok')});
if(store.get('al_sfx')==='1'){on=true}
d.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('a.btn,button.btn,.tabs button,.virt button,.space,.sticker,.hd .links a,.mnav a,.burger,.brand');if(t&&t.id!=='sfx'&&t.id!=='d20')SFX.play('tap');
 if(e.target.closest&&e.target.closest('#nextstep,#prevstep,.space'))SFX.play('step')},true);
if(fine)d.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('.btn,.tile,.folder,.sticky,.ticket');if(t&&!t.contains(e.relatedTarget))SFX.play('hover')});
SFX.set(on);

/* ================= LOADER ================= */
var ld=$('#loader');
function openSite(withSound){
 de.classList.add('go');d.body.classList.remove('noscroll');
 if(withSound!==undefined){SFX.set(withSound);if(withSound){SFX.play('whoosh');var mb=$('#music');if(mb&&!mb.classList.contains('on'))mb.click()}}
 store.set('al_seen','1');
 if(ld){ld.classList.add('out');setTimeout(function(){ld.remove()},1000)}
}
if(ld&&(reduce||store.get('al_seen')==='1')){ld.remove();ld=null;de.classList.add('go')}
else if(ld){
 d.body.classList.add('noscroll');
 var n=$('#ldn'),bar=$('#ldbar'),tx=$('#ldt'),mp=$('#ldmeeple'),pth=$('#ldpath'),btns=$('#ldbtns');
 var T=['Si preparano i dadi…','Si srotola la mappa…','Si accendono le candele…','Tutto pronto: al tavolo!'];
 var t0=performance.now(),MIN=2300,loaded=false,done=false,len=pth?pth.getTotalLength():0;
 function fin(){loaded=true}
 if(d.readyState==='complete')fin();else addEventListener('load',fin);
 if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){});
 setTimeout(fin,6000);
 (function step(now){var p=Math.min(1,(now-t0)/MIN);p=1-Math.pow(1-p,2.2);if(!loaded)p=Math.min(p,.92);
  var v=Math.round(p*100);n.textContent=v;bar.style.width=v+'%';tx.textContent=T[v<35?0:v<70?1:v<100?2:3];
  if(mp&&len){var pt=pth.getPointAtLength(len*p);mp.setAttribute('transform','translate('+(pt.x-14)+' '+(pt.y-34)+')')}
  if(v<100)requestAnimationFrame(step);else if(!done){done=true;btns.hidden=false;ld.classList.add('ready');setTimeout(function(){var b=$('#ldsound');if(b)b.focus({preventScroll:true})},60)}})(t0);
 $('#ldsound').addEventListener('click',function(){ensure();openSite(true)});
 $('#ldsilent').addEventListener('click',function(){openSite(false)});
}else{de.classList.add('go')}

/* ================= SCROLL: parallasse + scena 3D ================= */
var px=$$('[data-px]'),s3=$$('[data-s3d]'),tbl=$('#table'),hero=$('#hero'),tilt={x:0,y:0,tx:0,ty:0};
var vh=innerHeight;addEventListener('resize',function(){vh=innerHeight});
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function frameScroll(){
 var y=window.scrollY||de.scrollTop;
 if(!reduce){
  px.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;el.style.setProperty('--ty',((r.top+r.height/2-vh/2)*parseFloat(el.getAttribute('data-px'))).toFixed(1)+'px')});
  s3.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;var p=clamp((vh-r.top)/(vh*.75),0,1);el.style.transform='perspective(1100px) rotateX('+((1-p)*16).toFixed(2)+'deg) translateY('+((1-p)*26).toFixed(1)+'px) scale('+(.94+.06*p).toFixed(3)+')'})}
 if(tbl&&!reduce&&hero){var hp=clamp(y/(hero.offsetHeight*.9),0,1);tilt.sy=hp}
}
/* ================= MOUSE TRACKING: tavolo 3D ================= */
if(tbl&&!reduce){
 var hov=false;
 hero.addEventListener('pointermove',function(e){var r=tbl.getBoundingClientRect();tilt.tx=clamp(((e.clientX-r.left)/r.width-.5)*2,-1.2,1.2);tilt.ty=clamp(((e.clientY-r.top)/r.height-.5)*2,-1.2,1.2)});
 hero.addEventListener('pointerleave',function(){tilt.tx=0;tilt.ty=0});
}
function frameTilt(){
 if(!tbl||reduce)return;
 tilt.x+=(tilt.tx-tilt.x)*.08;tilt.y+=(tilt.ty-tilt.y)*.08;var sy=tilt.sy||0;
 tbl.style.transform='perspective(1100px) rotateX('+(-tilt.y*7+sy*34).toFixed(2)+'deg) rotateY('+(tilt.x*9).toFixed(2)+'deg) rotateZ(1.4deg) scale('+(1-sy*.08).toFixed(3)+')';
 tbl.style.setProperty('--px',tilt.x.toFixed(3));tbl.style.setProperty('--py',tilt.y.toFixed(3));
}
/* bottoni magnetici */
if(fine&&!reduce){d.addEventListener('pointermove',function(e){var b=e.target.closest&&e.target.closest('.btn');
 $$('.btn.mg').forEach(function(x){if(x!==b){x.style.translate='';x.classList.remove('mg')}});
 if(b){var r=b.getBoundingClientRect();b.classList.add('mg');b.style.translate=(((e.clientX-r.left)/r.width-.5)*8).toFixed(1)+'px '+(((e.clientY-r.top)/r.height-.5)*6).toFixed(1)+'px'}},{passive:true})}

/* ================= SCIA DI DADI E CORIANDOLI + scintille al click ================= */
var fog=$('#fog'),fc=fog&&fog.getContext('2d'),bits=[],sparks=[],mx=-99,my=-99,lx=-99,ly=-99,W=0,H=0,dpr=1,vx=0,vy=0;
function size(){if(!fog)return;dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;fog.width=W*dpr;fog.height=H*dpr;fc.setTransform(dpr,0,0,dpr,0,0)}
var DC=['#fbf2d8','#c8553a','#e3a22f','#6fbdb8','#9a6ab0'],CF=['#c8553a','#e3a22f','#3f9f99','#7a4a8a','#5b8c3a','#e58aa0'];
var PIPS={1:[[.5,.5]],2:[[.28,.28],[.72,.72]],3:[[.28,.28],[.5,.5],[.72,.72]],4:[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],5:[[.28,.28],[.72,.28],[.5,.5],[.28,.72],[.72,.72]],6:[[.28,.26],[.72,.26],[.28,.5],[.72,.5],[.28,.74],[.72,.74]]};
var dice=[];
function mkDie(col,n){var c=d.createElement('canvas');c.width=c.height=48;var g=c.getContext('2d');
 g.lineJoin='round';g.fillStyle=col;g.strokeStyle='#1d2a2e';g.lineWidth=3.5;
 g.beginPath();if(g.roundRect)g.roundRect(5,5,38,38,9);else g.rect(5,5,38,38);g.fill();g.stroke();
 g.fillStyle=(col==='#fbf2d8'||col==='#e3a22f'||col==='#6fbdb8')?'#1d2a2e':'#fff';
 PIPS[n].forEach(function(p){g.beginPath();g.arc(5+p[0]*38,5+p[1]*38,3.6,0,6.283);g.fill()});return c}
if(fog&&!reduce){
 size();addEventListener('resize',size);
 DC.forEach(function(c,i){dice[i]=[];for(var n=1;n<=6;n++)dice[i][n]=mkDie(c,n)});
 function spawn(x,y,sp){
  var isDie=Math.random()<.62,ang=Math.atan2(vy,vx)+Math.PI+(Math.random()-.5)*1.6,pw=1+Math.random()*2.2+Math.min(sp,40)*.05;
  bits.push({k:isDie?0:1,x:x,y:y,vx:Math.cos(ang)*pw*.8+(Math.random()-.5)*1.2,vy:-1.4-Math.random()*2.2,r:Math.random()*6.28,vr:(Math.random()-.5)*.45,
   s:isDie?18+Math.random()*10:5+Math.random()*4,ci:Math.floor(Math.random()*DC.length),n:1+Math.floor(Math.random()*6),life:0,max:55+Math.random()*30,cf:CF[Math.floor(Math.random()*CF.length)],b:0,tf:Math.random()*6.28})}
 addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;
  var dx=mx-lx,dy=my-ly,dist=Math.sqrt(dx*dx+dy*dy);vx=dx;vy=dy;
  if(dist>80||lx<0){if(Math.random()<.6)spawn(mx,my,dist);lx=mx;ly=my}},{passive:true});
 d.addEventListener('pointerdown',function(e){
  var cols=['#e3a22f','#c8553a','#3f9f99','#fdf6e3','#7a4a8a'];for(var i=0;i<12;i++){var a=Math.random()*6.283,s=1.6+Math.random()*3;sparks.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.2,life:0,max:34+Math.random()*20,c:cols[i%5],s:2+Math.random()*2.6})}
  for(var k=0;k<3;k++){vx=(Math.random()-.5)*10;vy=(Math.random()-.5)*10;spawn(e.clientX,e.clientY,30)}
  SFX.play('spark')});
 function drawFog(){fc.clearRect(0,0,W,H);
  for(var i=bits.length-1;i>=0;i--){var p=bits[i];p.life++;if(p.life>p.max){bits.splice(i,1);continue}
   p.vy+=.22;p.vx*=.992;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
   if(p.y>H-p.s*.5&&p.vy>0&&p.b<3){p.y=H-p.s*.5;p.vy*=-.5;p.vx*=.8;p.vr*=.8;p.b++}
   var k=p.life/p.max;fc.globalAlpha=k>.65?1-(k-.65)/.35:1;
   fc.save();fc.translate(p.x,p.y);fc.rotate(p.r);
   if(p.k===0){fc.drawImage(dice[p.ci][p.n],-p.s/2,-p.s/2,p.s,p.s)}
   else{fc.fillStyle=p.cf;fc.scale(1,Math.abs(Math.cos(p.tf+p.life*.2))*.9+.1);fc.fillRect(-p.s/2,-p.s*.3,p.s,p.s*.6)}
   fc.restore()}
  fc.globalAlpha=1;
  for(var j=sparks.length-1;j>=0;j--){var s=sparks[j];s.life++;if(s.life>s.max){sparks.splice(j,1);continue}s.vy+=.12;s.x+=s.vx;s.y+=s.vy;fc.globalAlpha=1-s.life/s.max;fc.fillStyle=s.c;fc.beginPath();fc.arc(s.x,s.y,s.s,0,6.283);fc.fill()}
  fc.globalAlpha=1}
 window.__drawFog=drawFog;
}
/* ================= PARTICELLE INTERATTIVE (lucciole) nell'eroe ================= */
var sc=$('#sparks'),sx=sc&&sc.getContext('2d'),fl=[],hv=true,sw=0,sh=0,hm={x:-999,y:-999};
if(sc&&!reduce){
 var glow=d.createElement('canvas');glow.width=glow.height=48;var gg=glow.getContext('2d'),rg=gg.createRadialGradient(24,24,0,24,24,24);rg.addColorStop(0,'rgba(255,214,120,1)');rg.addColorStop(.25,'rgba(240,170,50,.75)');rg.addColorStop(1,'rgba(240,170,50,0)');gg.fillStyle=rg;gg.fillRect(0,0,48,48);
 function hs(){var dp=Math.min(2,devicePixelRatio||1);sw=hero.clientWidth;sh=hero.clientHeight;sc.width=sw*dp;sc.height=sh*dp;sx.setTransform(dp,0,0,dp,0,0);
  var n=Math.round(clamp(sw*sh/16000,26,80));while(fl.length<n)fl.push({x:Math.random()*sw,y:Math.random()*sh,vx:0,vy:0,a:Math.random()*6.28,s:5+Math.random()*9,sp:.2+Math.random()*.5,ph:Math.random()*6.28});fl.length=n}
 hs();addEventListener('resize',hs);
 hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();hm.x=e.clientX-r.left;hm.y=e.clientY-r.top});
 hero.addEventListener('pointerleave',function(){hm.x=hm.y=-999});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){hv=es[0].isIntersecting}).observe(hero);
 window.__drawSparks=function(t){sx.clearRect(0,0,sw,sh);
  for(var i=0;i<fl.length;i++){var f=fl[i];f.a+=(Math.random()-.5)*.25;f.vx+=Math.cos(f.a)*.012*f.sp;f.vy+=Math.sin(f.a)*.012*f.sp-.0015;
   var dx=f.x-hm.x,dy=f.y-hm.y,dd=dx*dx+dy*dy;if(dd<19000){var m=Math.sqrt(dd)||1,F=(1-m/138)*1.1;f.vx+=dx/m*F;f.vy+=dy/m*F}
   f.vx*=.95;f.vy*=.95;f.x+=f.vx;f.y+=f.vy;if(f.x<-20)f.x=sw+20;if(f.x>sw+20)f.x=-20;if(f.y<-20)f.y=sh+20;if(f.y>sh+20)f.y=-20;
   var tw=.55+.45*Math.sin(t/420+f.ph);sx.globalAlpha=tw;var s=f.s*(1+.2*tw);sx.drawImage(glow,f.x-s,f.y-s,s*2,s*2)}
  sx.globalAlpha=1}
}
/* ================= LOOP ================= */
var sTick=false;addEventListener('scroll',function(){if(!sTick){sTick=true;requestAnimationFrame(function(){sTick=false;frameScroll()})}},{passive:true});
frameScroll();
function loop(t){if(d.hidden)return;frameTilt();if(window.__drawFog)__drawFog();if(window.__drawSparks&&hv)__drawSparks(t||0);requestAnimationFrame(loop)}
if(!reduce)requestAnimationFrame(loop);
})();
