(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rnd=Math.random;
  // stars
  var st=document.getElementById('stars');
  for(var i=0;i<90;i++){var s=document.createElement('i');s.className='star';
    s.style.left=rnd()*100+'%';s.style.top=rnd()*100+'%';s.style.animationDelay=rnd()*3+'s';
    s.style.transform='scale('+(.5+rnd()*1.3)+')';st.appendChild(s);}
  // skyline
  var sky=document.getElementById('sky'),x=0,out='';
  while(x<400){var w=14+rnd()*24,h=30+rnd()*80;
    out+='<rect x="'+x+'" y="'+(130-h)+'" width="'+w+'" height="'+h+'" fill="#0a0820"/>';
    for(var wy=130-h+6;wy<122;wy+=9)for(var wx=x+3;wx<x+w-4;wx+=6)
      if(rnd()<.35)out+='<rect x="'+wx+'" y="'+wy+'" width="2.5" height="3.5" fill="#f4cd84" opacity=".8" class="star" style="animation-delay:'+(rnd()*4).toFixed(1)+'s;animation-duration:'+(2+rnd()*3).toFixed(1)+'s"/>';
    x+=w+2;}
  sky.innerHTML=out;
  // hearts
  var hs=document.getElementById('hearts');
  function heart(){var h=document.createElement('span');h.className='heart';h.textContent='♥';
    h.style.left=rnd()*100+'%';h.style.fontSize=(12+rnd()*22)+'px';h.style.opacity=.5+rnd()*.5;
    var t=7+rnd()*6;h.style.animationDuration=t+'s';hs.appendChild(h);setTimeout(function(){h.remove()},t*1000);}
  if(!reduce)setInterval(heart,1000);
  // fireworks, hearts and confetti on one canvas
  var cv=document.getElementById('fw'),cx=cv.getContext('2d'),W,H,R=window.devicePixelRatio||1,P=[];
  function size(){R=window.devicePixelRatio||1;W=cv.width=innerWidth*R;H=cv.height=innerHeight*R}
  size();addEventListener('resize',size);
  var cols=['#f4cd84','#ff8fab','#ffffff','#9ad1ff','#d9a6ff','#ffb36b'];
  function pick(){return cols[Math.floor(rnd()*cols.length)]}
  function burst(px,py,type){var c=pick(),n=type==='heart'?44:64,i;
    for(i=0;i<n;i++){var vx,vy;
      if(type==='heart'){var t=Math.PI*2*i/n;vx=16*Math.pow(Math.sin(t),3)*.2;vy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.2;c='#ff8fab'}
      else{var a=Math.PI*2*i/n,v=1.5+rnd()*3.6;vx=Math.cos(a)*v;vy=Math.sin(a)*v}
      P.push({x:px*R,y:py*R,vx:vx*R,vy:vy*R,l:1,dk:.011+rnd()*.006,c:c,s:2*R,g:.035*R})}}
  function confetti(){for(var i=0;i<70;i++)P.push({x:rnd()*W,y:-10*R,vx:(rnd()-.5)*2*R,vy:(1+rnd()*2.5)*R,l:1.6,dk:.006,c:pick(),s:6*R,g:.01*R,sq:1,rot:rnd()*6,vr:(rnd()-.5)*.3})}
  function loop(){cx.globalCompositeOperation='destination-out';cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(0,0,W,H);
    cx.globalCompositeOperation='lighter';
    P=P.filter(function(p){return p.l>0});
    P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.985;p.l-=p.dk;
      cx.globalAlpha=Math.max(Math.min(p.l,1),0);cx.fillStyle=p.c;
      if(p.sq){p.rot+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);cx.restore()}
      else{cx.beginPath();cx.arc(p.x,p.y,p.s,0,6.3);cx.fill()}});
    cx.globalAlpha=1;requestAnimationFrame(loop)}
  loop();
  function auto(){burst(innerWidth*(.12+rnd()*.76),innerHeight*(.1+rnd()*.38),rnd()<.25?'heart':'')}
  function show(n){for(var i=0;i<n;i++)setTimeout(auto,i*260);for(var j=0;j<14;j++)setTimeout(heart,j*80)}
  if(!reduce){setInterval(auto,2000);setTimeout(auto,400)}
  // sparkle trail + tap bursts
  var last=0;
  addEventListener('pointermove',function(e){if(reduce)return;var n=Date.now();if(n-last<40)return;last=n;
    P.push({x:e.clientX*R,y:e.clientY*R,vx:(rnd()-.5)*R,vy:(rnd()-.2)*R,l:.7,dk:.03,c:'#f4cd84',s:1.8*R,g:.02*R})});
  addEventListener('pointerdown',function(e){if(reduce||e.target.closest('button'))return;burst(e.clientX,e.clientY,rnd()<.4?'heart':'')});
  document.getElementById('fab').addEventListener('click',function(){show(9)});
  // reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.2});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  // envelope
  var env=document.getElementById('env'),lt=document.getElementById('letter');
  env.addEventListener('click',function(){
    var o=env.classList.toggle('open');lt.classList.toggle('open',o);env.setAttribute('aria-expanded',o);
    if(o){show(7);if(!reduce)confetti();
      setTimeout(function(){lt.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})},900)}});
})();
