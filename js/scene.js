/* scena, d20, lucciole, parallasse (dalla landing originale) */
(function(){
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var DPR = Math.min(window.devicePixelRatio||1, 2);
var mobile = innerWidth < 700;

/* titolo lettera per lettera */
var delay = .25;
document.querySelectorAll('h1 [data-txt]').forEach(function(l){
  l.textContent='';l.setAttribute('aria-hidden','true');
  l.dataset.txt.split('').forEach(function(c){
    var s=document.createElement('span');
    if(c===' '){s.innerHTML='&nbsp;';l.appendChild(s);return;}
    s.className='ch';s.textContent=c;
    s.style.animationDelay=delay.toFixed(2)+'s'+(l.classList.contains('l2')?', '+(2.4+delay).toFixed(2)+'s':'');
    delay+=.07;l.appendChild(s);
  });
  delay+=.15;
});

/* barra */
var top=document.getElementById('top');
function onScroll(){top.classList.toggle('solid',scrollY>40)}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* cielo */
var sky=document.getElementById('sky'),sx=sky.getContext('2d'),stars=[];
function sizeSky(){
  sky.width=sky.offsetWidth*DPR;sky.height=sky.offsetHeight*DPR;
  stars=[];var n=mobile?110:220;
  for(var i=0;i<n;i++)stars.push({x:Math.random(),y:Math.random()*.75,r:Math.random()*1.3+.3,p:Math.random()*6.28,s:.6+Math.random()*1.8});
}
function drawSky(t){
  sx.clearRect(0,0,sky.width,sky.height);sx.fillStyle='#fff';
  for(var i=0;i<stars.length;i++){var s=stars[i];
    sx.globalAlpha=reduce?.8:.35+.65*Math.abs(Math.sin(s.p+t*.001*s.s));
    sx.beginPath();sx.arc(s.x*sky.width,s.y*sky.height,s.r*DPR,0,6.28);sx.fill();
  }
  sx.globalAlpha=1;
}

/* lucciole e scintille */
var cv=document.getElementById('sparks'),cx=cv.getContext('2d'),P=[],mx=-999,my=-999,GOLD='g';
function mkSprite(rgb){var s=document.createElement('canvas');s.width=s.height=64;var g=s.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba('+rgb+',1)');gr.addColorStop(.25,'rgba('+rgb+',.55)');gr.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return s}
var sprG=mkSprite('255,214,120'),sprL=mkSprite('215,190,255');
function spawn(x,y,burst){
  P.push({x:x!=null?x:Math.random()*cv.width,y:y!=null?y:cv.height*(.55+Math.random()*.5),
    vx:(Math.random()-.5)*(burst?6:.4)*DPR,vy:-(burst?(1+Math.random()*5):(.2+Math.random()*.6))*DPR,
    r:(burst?1.2+Math.random()*2.2:1+Math.random()*2.4)*DPR,life:0,max:burst?60+Math.random()*50:300+Math.random()*300,
    w:Math.random()*6.28,c:Math.random()<.75?GOLD:'l',burst:burst});
}
function sizeSparks(){cv.width=cv.offsetWidth*DPR;cv.height=cv.offsetHeight*DPR;
  if(!P.length){for(var i=0;i<(mobile?28:55);i++){spawn();P[i].life=Math.random()*P[i].max}}}
function drawSparks(){
  cx.clearRect(0,0,cv.width,cv.height);cx.globalCompositeOperation='lighter';
  for(var i=P.length-1;i>=0;i--){var p=P[i];
    p.life++;p.w+=.03;
    p.x+=p.vx+(p.burst?0:Math.sin(p.w)*.35*DPR);p.y+=p.vy;
    if(p.burst){p.vy+=.06*DPR;p.vx*=.98}
    var dx=mx-p.x,dy=my-p.y,d=Math.hypot(dx,dy);
    if(!p.burst&&d<160*DPR&&d>1){p.x+=dx/d*.6*DPR;p.y+=dy/d*.6*DPR}
    var k=p.life/p.max,a=k<.15?k/.15:1-(k-.15)/.85;
    if(p.life>=p.max||p.y<-20){P.splice(i,1);if(!p.burst)spawn();continue}
    cx.globalAlpha=Math.max(0,a);var R=p.r*5;
    cx.drawImage(p.c===GOLD?sprG:sprL,p.x-R,p.y-R,R*2,R*2);
  }
  cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
}
var hero=document.getElementById('hero'),tx=0,ty=0,cxp=0,cyp=0;
hero.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mx=(e.clientX-r.left)*DPR;my=(e.clientY-r.top)*DPR;tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5)});
hero.addEventListener('pointerleave',function(){mx=my=-999;tx=ty=0});

/* parallasse */
var layers=[].slice.call(document.querySelectorAll('[data-depth]'));
function parallax(){
  cxp+=(tx-cxp)*.05;cyp+=(ty-cyp)*.05;
  var sy=Math.min(scrollY,innerHeight);
  layers.forEach(function(l){var d=+l.dataset.depth;
    l.style.transform='translate3d('+(-cxp*60*d)+'px,'+(sy*d*.6-cyp*30*d)+'px,0)';});
}

/* d20 in 3D */
var dc=document.getElementById('d20'),dx=dc.getContext('2d');
var phi=(1+Math.sqrt(5))/2,V=[[-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],[0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],[phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]];
var F=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
var NUM=[20,8,14,2,12,10,16,4,18,6,3,15,9,17,1,11,5,13,7,19];
var rx=.5,ry=.6,rz=0,vx=.004,vy=.007,vz=0,rolling=false,shown=20;
function rot(v){
  var x=v[0],y=v[1],z=v[2],c,s,t;
  c=Math.cos(rx);s=Math.sin(rx);t=y*c-z*s;z=y*s+z*c;y=t;
  c=Math.cos(ry);s=Math.sin(ry);t=x*c+z*s;z=-x*s+z*c;x=t;
  c=Math.cos(rz);s=Math.sin(rz);t=x*c-y*s;y=x*s+y*c;x=t;
  return [x,y,z];
}
function drawD20(){
  var W=dc.width,S=W*.27,C=W/2;dx.clearRect(0,0,W,W);
  var R=V.map(rot),fs=[];
  F.forEach(function(f,i){
    var a=R[f[0]],b=R[f[1]],c=R[f[2]];
    var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2];
    var nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx,nl=Math.hypot(nx,ny,nz);nx/=nl;ny/=nl;nz/=nl;
    var mx0=(a[0]+b[0]+c[0])/3,my0=(a[1]+b[1]+c[1])/3,cz=(a[2]+b[2]+c[2])/3;
    if(nx*mx0+ny*my0+nz*cz<0){nx=-nx;ny=-ny;nz=-nz}
    fs.push({p:[a,b,c],z:cz,n:[nx,ny,nz],i:i});
  });
  fs.sort(function(p,q){return p.z-q.z});
  fs.forEach(function(f){
    var L=Math.max(0,f.n[0]*-.35+f.n[1]*-.45+f.n[2]*.82),light=.25+.75*L;
    dx.beginPath();
    f.p.forEach(function(v,k){var X=C+v[0]*S,Y=C+v[1]*S;k?dx.lineTo(X,Y):dx.moveTo(X,Y)});
    dx.closePath();
    dx.fillStyle='rgb('+Math.round(58+130*light)+','+Math.round(26+70*light)+','+Math.round(112+110*light)+')';dx.fill();
    dx.lineWidth=W*.012;dx.strokeStyle='rgba(246,185,59,'+(.55+.45*L)+')';dx.lineJoin='round';dx.stroke();
  });
  var f=fs[fs.length-1],ax=0,ay=0;f.p.forEach(function(v){ax+=C+v[0]*S;ay+=C+v[1]*S});ax/=3;ay/=3;
  dx.font=(W*.15)+"px 'Bowlby One', sans-serif";dx.textAlign='center';dx.textBaseline='middle';
  dx.fillStyle='#ffe08a';dx.shadowColor='rgba(246,185,59,.9)';dx.shadowBlur=W*.04;
  dx.fillText(rolling?NUM[f.i]:shown,ax,ay+W*.008);dx.shadowBlur=0;
}
var msg=document.getElementById('diceMsg'),mt;
document.getElementById('dice').addEventListener('click',function(){
  if(rolling)return;rolling=true;msg.classList.remove('show');
  vx=.25+Math.random()*.15;vy=.3+Math.random()*.15;vz=.12;
  if(reduce){finish();drawD20();}
});
function finish(){
  rolling=false;shown=1+Math.floor(Math.random()*20);
  msg.textContent=shown===20?'CRITICO! ✨':shown===1?'Ahi! Ritenta, eroe!':shown>=15?'Ottimo tiro!':shown>=8?'Niente male!':'Tira ancora!';
  msg.classList.add('show');clearTimeout(mt);mt=setTimeout(function(){msg.classList.remove('show')},2600);
  if(!reduce){var r=dc.getBoundingClientRect(),h=cv.getBoundingClientRect();
    var bx=(r.left+r.width/2-h.left)*DPR,by=(r.top+r.height/2-h.top)*DPR;
    if(r.bottom>h.top&&r.top<h.bottom)for(var i=0;i<(shown===20?90:40);i++)spawn(bx,by,true);}
  vx=.004;vy=.007;vz=0;
}
var lastT=0;
function stepD20(t){
  var k=lastT?Math.min(4,(t-lastT)/16.7):1;lastT=t;
  rx+=vx*k;ry+=vy*k;rz+=vz*k;
  if(rolling){vx*=Math.pow(.965,k);vy*=Math.pow(.965,k);vz*=Math.pow(.95,k);if(vx<.012)finish();}
}

/* carte degli eroi: tocco per girarle */
document.querySelectorAll('.hcard').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('flip')})});

/* comparsa allo scorrimento */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
  e.target.classList.add('in');
  if(e.target.classList.contains('frame'))e.target.classList.add('lit');
  e.target.querySelectorAll&&e.target.querySelectorAll('.frame').forEach(function(f){f.classList.add('lit')});
  io.unobserve(e.target)}})},{threshold:.2,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv,.frame,#quest,#timeline').forEach(function(el){io.observe(el)});

/* ciclo */
var running=true;
document.addEventListener('visibilitychange',function(){running=!document.hidden;if(running)requestAnimationFrame(loop)});
function resize(){mobile=innerWidth<700;sizeSky();sizeSparks();}
addEventListener('resize',resize);resize();
function loop(t){
  if(!running)return;
  if(hero.getBoundingClientRect().bottom>0){drawSky(t);drawSparks();parallax();stepD20(t);drawD20();}
  requestAnimationFrame(loop);
}
if(reduce){drawSky(0);drawD20();document.querySelectorAll('.frame').forEach(function(f){f.classList.add('lit')});}
else requestAnimationFrame(loop);
if(document.fonts)document.fonts.ready.then(drawD20);
})();
