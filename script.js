var C=[["Participating in Workplace Communication","August 25, 2026"],["Receiving and Responding to Workplace Communication","August 31, 2026"],["English as a Medium of Instruction","August 31, 2026"],["Using Educational Technology in the English Language Classroom","August 31, 2026"],["English for Tourism Professionals","September 10, 2026"],["English for Science, Technology, Engineering, and Mathematics (eStem)","September 4, 2026"],["English for Business and Entrepreneurship","August 25, 2026"],["HTML Essentials","May 16, 2025"]],
g=document.getElementById('g'),dlg=document.getElementById('dlg'),vw=document.getElementById('vw'),cap=document.getElementById('cap'),cur=0;
function src(i){return 'cert'+(i+1)+'_page-0001.jpg'}
function show(i){cur=(i+C.length)%C.length;vw.innerHTML='';var im=new Image();im.alt=C[cur][0];im.onerror=function(){vw.innerHTML='<div class="ph">Certificate image not found yet</div>'};im.src=src(cur);vw.appendChild(im);cap.textContent=C[cur][0]}
C.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.className='glass cert';
b.innerHTML='<div class="th">Certificate '+(i+1)+'<img src="'+src(i)+'" alt="" onerror="this.remove()"></div><h3></h3><small>TESDA Online Program · '+c[1]+'</small>';
b.querySelector('h3').textContent=c[0];b.onclick=function(){show(i);dlg.showModal()};
b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transform='perspective(700px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg) translateY(-4px)'});
b.addEventListener('mouseleave',function(){b.style.transform=''});g.appendChild(b)});
document.getElementById('pv').onclick=function(){show(cur-1)};document.getElementById('nx').onclick=function(){show(cur+1)};
document.getElementById('cl').onclick=function(){dlg.close()};
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
dlg.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
document.getElementById('f').onsubmit=function(e){e.preventDefault();var s=document.getElementById('st');
if(!this.checkValidity()){s.textContent='Please add your name, a valid email and a message.';return}
var k=document.getElementById('t'),to=MAILS[k.value];location.href='mailto:'+to+'?subject='+encodeURIComponent(k.options[k.selectedIndex].text+' from '+document.getElementById('n').value)+'&body='+encodeURIComponent(document.getElementById('m').value+'\n\nReply to: '+document.getElementById('e').value);
s.textContent='Opening your email app…'};
var gl=document.getElementById('glow');
document.addEventListener('mousemove',function(e){gl.classList.add('on');gl.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
document.addEventListener('mouseleave',function(){gl.classList.remove('on')});
if('IntersectionObserver' in window){var L=document.querySelectorAll('#nv a'),io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)L.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section').forEach(function(s){io.observe(s)})}
var pg=document.getElementById('prog'),tb=document.getElementById('top-btn');
function onS(){var h=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')';tb.classList.toggle('on',scrollY>600)}
addEventListener('scroll',onS,{passive:true});onS();
var tg=document.getElementById('tg'),R=document.documentElement;
function dark(){var t=R.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
function ico(){tg.textContent=dark()?'☀':'☾'}ico();
tg.onclick=function(){R.setAttribute('data-theme',dark()?'light':'dark');ico()};

var fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function spark(x,y,vx,vy,life,ch){var s=document.createElement('span');s.textContent=ch||'✦';s.className='sp';s.style.left=x+'px';s.style.top=y+'px';document.body.appendChild(s);s.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:'translate('+vx+'px,'+vy+'px) scale(.2) rotate(180deg)',opacity:0}],{duration:life,easing:'ease-out'}).onfinish=function(){s.remove()}}
function tilt(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transform='perspective(700px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) translateY(-4px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})}
if(fine&&!calm){var lt=0;
addEventListener('mousemove',function(e){var n=Date.now();if(n-lt<70)return;lt=n;spark(e.clientX,e.clientY,(Math.random()-.5)*30,20+Math.random()*30,800,Math.random()<.5?'✦':'✧')});
addEventListener('click',function(e){for(var i=0;i<10;i++){var a=Math.random()*6.28,d=30+Math.random()*50;spark(e.clientX,e.clientY,Math.cos(a)*d,Math.sin(a)*d,700)}});
document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.2)+'px '+((e.clientY-r.top-r.height/2)*.3)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});
document.querySelectorAll('.col').forEach(tilt)}
document.querySelectorAll('.stat b').forEach(function(el){var t=+el.textContent;el.textContent='0';var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();if(calm){el.textContent=t;return}var s=null;(function f(ts){if(!s)s=ts;var p=Math.min(1,(ts-s)/1200);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())}},{threshold:.6});o.observe(el)});
var SH={flower:function(t){var r=.38+.12*Math.abs(Math.cos(4*t));return[50+r*100*Math.cos(t),50+r*100*Math.sin(t)]},heart:function(t){var x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[50+x*2.9,42-y*2.6]},spark:function(t){var r=.18+.32*Math.pow(Math.abs(Math.cos(2*t)),2.2);return[50+r*100*Math.cos(t),50+r*100*Math.sin(t)]}};
function poly(f){var p=[];for(var i=0;i<180;i++){var q=f(i/180*6.2832);p.push(q[0].toFixed(1)+'% '+q[1].toFixed(1)+'%')}return 'polygon('+p.join(',')+')'}
var pf=document.querySelector('.pf'),pwe=document.getElementById('pw'),sb=document.querySelectorAll('.shp button');
function setShape(s){pf.style.clipPath='';pf.style.webkitClipPath='';if(s==='blob'){pf.removeAttribute('data-s');pwe.removeAttribute('data-s')}else{pf.setAttribute('data-s',s);pwe.setAttribute('data-s',s);if(SH[s]){var c=poly(SH[s]);pf.style.clipPath=c;pf.style.webkitClipPath=c}}sb.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===s)})}
sb.forEach(function(b){b.onclick=function(){setShape(b.dataset.s)}});
pf.addEventListener('click',function(){if(pf.dataset.s==='stack'){pwe.style.setProperty('--r1',(-14+Math.random()*10)+'deg');pwe.style.setProperty('--r2',(4+Math.random()*12)+'deg')}});
var sk=document.getElementById('stk'),cs=[].slice.call(sk.children),ord=cs.map(function(_,i){return i}),sx=null,dx=0;
function lay(){ord.forEach(function(ci,p){var c=cs[ci];c.style.zIndex=cs.length-p;c.style.opacity=1;c.style.transform=p?'translateY('+p*12+'px) scale('+(1-p*.06)+') rotate('+(p%2?6:-6)+'deg)':'none'})}
function nxt(d){var c=cs[ord[0]];c.style.transform='translateX('+d*500+'px) rotate('+d*25+'deg)';c.style.opacity=0;setTimeout(function(){ord.push(ord.shift());c.style.transition='none';lay();void c.offsetWidth;c.style.transition=''},350)}
sk.addEventListener('pointerdown',function(e){sx=e.clientX;dx=0;cs[ord[0]].classList.add('drag');sk.setPointerCapture(e.pointerId)});
sk.addEventListener('pointermove',function(e){if(sx===null)return;dx=e.clientX-sx;cs[ord[0]].style.transform='translateX('+dx+'px) rotate('+dx/18+'deg)'});
sk.addEventListener('pointerup',function(){if(sx===null)return;cs[ord[0]].classList.remove('drag');if(Math.abs(dx)>60||Math.abs(dx)<5)nxt(dx<0?-1:1);else lay();sx=null});
sk.addEventListener('pointercancel',function(){if(sx!==null){cs[ord[0]].classList.remove('drag');lay();sx=null}});
sk.addEventListener('keydown',function(e){if(e.key==='ArrowRight')nxt(1);if(e.key==='ArrowLeft')nxt(-1)});
var MAILS={collab:'luistrolyanne@gmail.com',work:'lyanne.luistro@cvsu.edu.ph'};
document.querySelectorAll('[data-m]').forEach(function(a){a.textContent=MAILS[a.dataset.m];a.href='mailto:'+MAILS[a.dataset.m]});
document.querySelectorAll('.cp').forEach(function(b){b.onclick=function(){var t=MAILS[b.dataset.c];function ok(){b.textContent='Copied ✓';setTimeout(function(){b.textContent='Copy'},1600)}function fb(){var x=document.createElement('textarea');x.value=t;x.style.position='fixed';x.style.opacity='0';document.body.appendChild(x);x.select();try{document.execCommand('copy');ok()}catch(e){b.textContent='Select and copy'}x.remove()}try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}}});
var roles=['Computer Science student','web developer','content creator'],ri=0,rl=document.getElementById('role');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(function(){rl.classList.add('out');setTimeout(function(){ri=(ri+1)%roles.length;rl.textContent=roles[ri];rl.classList.remove('out')},350)},2600);
document.querySelectorAll('[data-soon]').forEach(function(a){a.setAttribute('aria-disabled','true');a.title='Link coming soon';a.addEventListener('click',function(e){e.preventDefault()})});
var PROJECT_URL='https://lyxaxyn.github.io/Hoshimachi-Suisei-Tribute/';
var pj=document.getElementById('pj');
if(PROJECT_URL){pj.href=PROJECT_URL;pj.target='_blank';pj.rel='noopener'}else{pj.addEventListener('click',function(e){e.preventDefault();var g=document.getElementById('go');g.textContent='Link coming soon';setTimeout(function(){g.textContent='View project ↗'},2000)})}
if('IntersectionObserver' in window&&!calm){document.documentElement.classList.add('rvj');
var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;rio.unobserve(el);el.classList.add('in');setTimeout(function(){el.classList.remove('rvx','in');el.style.transitionDelay=''},1400)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('section h2,section .sub,section .card,section .col,section .mb,section .cert,.chead').forEach(function(el){var ix=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;el.classList.add('rvx');el.style.transitionDelay=(Math.min(ix,6)*.09)+'s';rio.observe(el)})}
var orbs=document.querySelectorAll('.orb');
if(!calm)addEventListener('scroll',function(){var y=scrollY;orbs.forEach(function(o,i){o.style.translate='0 '+(-y*(.05+i*.04))+'px'})},{passive:true});
if(fine&&!calm){var rg=document.createElement('div');rg.className='ring';rg.setAttribute('aria-hidden','true');document.body.appendChild(rg);var rx=0,ry=0,tx=0,ty=0;
addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;rg.classList.toggle('big',!!(e.target.closest&&e.target.closest('a,button,.cert,.mb,.col')))});
(function lp(){rx+=(tx-rx)*.18;ry+=(ty-ry)*.18;rg.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(lp)})()}
lay();setShape('stack');