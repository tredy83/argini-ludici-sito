/* ===== musica fantasy generata dal browser (originale, senza file) ===== */
(function(){
var btn=document.getElementById('music'),AC=null,master=null,on=false,timer=null,nextT=0,step=0,bar=0;
var STEP=.4;
var CH=[[57,60,64],[53,57,60],[48,55,64],[55,59,62],[57,60,64],[52,55,59],[53,57,60],[55,59,62]];
var PAT=[0,2,4,3,1,2,4,-1,0,2,3,4,2,-1,1,-1];
function f(m){return 440*Math.pow(2,(m-69)/12)}
function build(ctx){
  var out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);
  var comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;comp.connect(out);
  var dry=ctx.createGain();dry.gain.value=.7;dry.connect(comp);
  var rev=ctx.createConvolver(),len=ctx.sampleRate*3.5,buf=ctx.createBuffer(2,len,ctx.sampleRate);
  for(var c=0;c<2;c++){var d=buf.getChannelData(c);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  rev.buffer=buf;var wet=ctx.createGain();wet.gain.value=.55;rev.connect(wet);wet.connect(comp);
  return {ctx:ctx,out:out,dry:dry,rev:rev};
}
function send(E,node){node.connect(E.dry);node.connect(E.rev)}
function pad(E,chord,t,dur){
  var ctx=E.ctx,lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=850;lp.Q.value=.4;
  var g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+2);g.gain.setValueAtTime(.05,t+dur-.4);g.gain.linearRampToValueAtTime(0,t+dur+2.2);
  lp.connect(g);send(E,g);
  chord.forEach(function(m){[-8,8].forEach(function(dt){
    var o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f(m);o.detune.value=dt;o.connect(lp);o.start(t);o.stop(t+dur+2.4);});});
  var b=ctx.createOscillator(),bg=ctx.createGain();b.type='sine';b.frequency.value=f(chord[0]-12);
  bg.gain.setValueAtTime(0,t);bg.gain.linearRampToValueAtTime(.11,t+1.5);bg.gain.setValueAtTime(.11,t+dur-.4);bg.gain.linearRampToValueAtTime(0,t+dur+1.8);
  b.connect(bg);bg.connect(E.dry);b.start(t);b.stop(t+dur+2);
}
function pluck(E,m,t,v,len){
  var ctx=E.ctx,o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();
  o.type='triangle';o.frequency.value=f(m);o2.type='sine';o2.frequency.value=f(m+12);
  lp.type='lowpass';lp.frequency.setValueAtTime(4200,t);lp.frequency.exponentialRampToValueAtTime(900,t+len);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  var g2=ctx.createGain();g2.gain.value=.3;o2.connect(g2);g2.connect(lp);
  o.connect(lp);lp.connect(g);send(E,g);o.start(t);o2.start(t);o.stop(t+len+.05);o2.stop(t+len+.05);
}
function schedule(E,s,t){
  var b=Math.floor(s/16)%CH.length,i=s%16,ch=CH[b];
  if(i===0)pad(E,ch,t,STEP*16);
  var arp=[ch[0]+12,ch[1]+12,ch[2]+12,ch[0]+24,ch[1]+24],p=PAT[i];
  if(p>=0)pluck(E,arp[p],t+(Math.random()*.012),.07+Math.random()*.04,1.8);
  if(i===0&&b%2===1)pluck(E,ch[2]+36,t+.2,.035,3.5);
}
window.__nottiMusic={build:build,schedule:schedule,STEP:STEP};
function tick(){
  while(nextT<AC.currentTime+.25){schedule(E,step,nextT);nextT+=STEP;step++}
}
var E=null;
function start(){
  if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C){btn.hidden=true;return}AC=new C();E=build(AC);}
  AC.resume();on=true;nextT=AC.currentTime+.1;step=Math.ceil(step/16)*16;
  E.out.gain.cancelScheduledValues(AC.currentTime);E.out.gain.setValueAtTime(E.out.gain.value,AC.currentTime);E.out.gain.linearRampToValueAtTime(1,AC.currentTime+2.5);
  clearInterval(timer);timer=setInterval(tick,80);tick();
  btn.classList.add('on');btn.setAttribute('aria-pressed','true');btn.setAttribute('aria-label','Spegni la musica');btn.querySelector('.txt').textContent='Musica';
}
function stop(){
  if(!AC)return;on=false;var n=AC.currentTime;
  E.out.gain.cancelScheduledValues(n);E.out.gain.setValueAtTime(E.out.gain.value,n);E.out.gain.linearRampToValueAtTime(0,n+1.2);
  clearInterval(timer);setTimeout(function(){if(!on)AC.suspend()},1400);
  btn.classList.remove('on');btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-label','Attiva la musica');
}
btn.addEventListener('click',function(){on?stop():start()});
document.addEventListener('visibilitychange',function(){if(!AC||!on)return;if(document.hidden){clearInterval(timer);AC.suspend()}else{AC.resume();nextT=AC.currentTime+.1;timer=setInterval(tick,80)}});
})();
