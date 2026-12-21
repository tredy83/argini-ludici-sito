(function(){
var d=document,items=[].slice.call(d.querySelectorAll('.pl-b')),lb=d.getElementById('lb');if(!lb||!items.length)return;
var im=d.getElementById('lbi'),cp=d.getElementById('lbc'),cur=0,last=null;
function show(i){cur=(i+items.length)%items.length;var b=items[cur];im.src=b.getAttribute('data-full');im.alt=b.querySelector('img').alt;cp.textContent=b.getAttribute('data-cap')}
function open(i){last=d.activeElement;show(i);lb.hidden=false;d.body.classList.add('noscroll');d.getElementById('lbx').focus()}
function close(){lb.hidden=true;im.removeAttribute('src');d.body.classList.remove('noscroll');if(last)last.focus()}
items.forEach(function(b,i){b.addEventListener('click',function(){open(i)})});
d.getElementById('lbx').addEventListener('click',close);
d.getElementById('lbp').addEventListener('click',function(){show(cur-1)});
d.getElementById('lbn').addEventListener('click',function(){show(cur+1)});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='FIGURE')close()});
d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1)});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1))},{passive:true});
})();
