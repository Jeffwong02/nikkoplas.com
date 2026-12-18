/* Scroll-story scenes: particle mind map, machine fleet track, finishing cards, gallery. Each runs only if its section is on the page. */
(function(){
  if(!document.getElementById('story'))return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var lerp=function(a,b,t){return a+(b-a)*t};
  var seg=function(p,a,b){return clamp((p-a)/(b-a),0,1)};
  var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
  var vh=innerHeight;

  /* scene progress: 0 when section top hits viewport top, 1 when its bottom hits viewport bottom */
  function prog(el){var r=el.getBoundingClientRect();var d=r.height-vh;return d<=0?0:clamp(-r.top/d,0,1)}

  /* ---------- HERO PARTICLES ---------- */
  var cv=document.getElementById('pellets'),cx=cv&&cv.getContext('2d'),P=[],W,H,DPR,WM,mouse={x:-1e4,y:-1e4};
  var heroP=0,heroT0=0,heroCopy=document.querySelector('.hero-copy'),heroAfter=document.querySelector('.hero-after'),cue=document.querySelector('.scroll-cue');
  function buildTargets(){
    var off=document.createElement('canvas'),o=off.getContext('2d');
    var word=W<700?'NIKKO\nPLAS':'NIKKOPLAS';
    var lines=word.split('\n');
    var fs=lines.length>1?Math.min(W/(lines[0].length*0.6),H*0.13):Math.min(W*0.5/(lines[0].length*0.56),H*0.2);
    off.width=W;off.height=H;
    o.fillStyle='#fff';o.textAlign='center';o.textBaseline='middle';
    o.font='700 '+fs+'px "Barlow Condensed", Inter, sans-serif';
    var cy=lines.length>1?H*0.26:H*0.47;
    lines.forEach(function(l,i){o.fillText(l,W/2,cy+(i-(lines.length-1)/2)*fs*0.92)});
    var d=o.getImageData(0,0,W,H).data,pts=[],gap=W<700?5:(fs<170?4:6);
    WM={l:W,r:0,t:H,b:0};
    for(var y=0;y<H;y+=gap)for(var x=0;x<W;x+=gap)if(d[(y*W+x)*4+3]>128){pts.push([x,y]);if(x<WM.l)WM.l=x;if(x>WM.r)WM.r=x;if(y<WM.t)WM.t=y;if(y>WM.b)WM.b=y}
    return pts;
  }
  var palette=['#1f6bff','#5aa2ff','#cfe2ff','#ffffff','#3d82ff','#ff9a3d'];
  function initParticles(){
    DPR=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;
    cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);
    var t=buildTargets();P=[];
    for(var i=0;i<t.length;i++){
      var ang=Math.random()*Math.PI*2,rad=Math.max(W,H)*(0.25+Math.random()*0.75);
      P.push({tx:t[i][0],ty:t[i][1],sx:W/2+Math.cos(ang)*rad,sy:H/2+Math.sin(ang)*rad*0.7,
        ph:Math.random()*6.28,sp:.3+Math.random()*.7,r:1+Math.random()*1.8,
        c:palette[(Math.random()*palette.length*(Math.random()<.93?.83:1))|0],dx:0,dy:0,
        delay:Math.random()*0.35});
    }
  }
  var tick=0;
  function drawParticles(){
    tick+=0.01;cx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){
      var p=P[i];
      var k=RM?1:ease(clamp((heroP*1.6-p.delay)/(1-0.35),0,1));
      var wob=(1-k)*40;
      var x=lerp(p.sx+Math.cos(tick*p.sp+p.ph)*wob*2,p.tx,k)+Math.sin(tick*2+p.ph)*(1-k)*6;
      var y=lerp(p.sy+Math.sin(tick*p.sp*1.3+p.ph)*wob,p.ty,k);
      /* mouse repulsion */
      var mx=x-mouse.x,my=y-mouse.y,md=mx*mx+my*my;
      if(md<9000){var f=(9000-md)/9000*18;p.dx+=mx/Math.sqrt(md+1)*f*.15;p.dy+=my/Math.sqrt(md+1)*f*.15}
      p.dx*=.9;p.dy*=.9;
      cx.globalAlpha=.35+.65*k;cx.fillStyle=p.c;
      cx.beginPath();cx.arc(x+p.dx,y+p.dy,p.r*(1-.35*k),0,6.283);cx.fill();
    }
    cx.globalAlpha=1;
  }
  /* ---------- MIND MAP ---------- */
  var mmNodes=[].slice.call(document.querySelectorAll('#mindmap .mm-node')),mmSvg=document.getElementById('mmLines'),mmPaths=[],mmDots=[];
  function layoutMindmap(){
    var box=cv.getBoundingClientRect(),ns='http://www.w3.org/2000/svg';
    mmSvg.setAttribute('viewBox','0 0 '+W+' '+H);mmSvg.innerHTML='';mmPaths=[];mmDots=[];
    mmNodes.forEach(function(n){
      n.style.visibility='hidden';n.style.opacity=0;
      var r=n.getBoundingClientRect(),tx=r.left-box.left+r.width/2,ty=r.top-box.top+r.height/2;
      var sx=clamp(tx,WM.l,WM.r),sy=clamp(ty,WM.t,WM.b);
      /* end on the node edge facing the wordmark */
      var ex=tx,ey=ty;
      if(Math.abs(tx-sx)>Math.abs(ty-sy)){ex=tx+(tx<sx?r.width/2:-r.width/2);}else{ey=ty+(ty<sy?r.height/2:-r.height/2);}
      var horiz=Math.abs(ex-sx)>Math.abs(ey-sy),d=horiz?
        'M'+sx+','+sy+' C'+(sx+(ex-sx)*.55)+','+sy+' '+(sx+(ex-sx)*.45)+','+ey+' '+ex+','+ey:
        'M'+sx+','+sy+' C'+sx+','+(sy+(ey-sy)*.55)+' '+ex+','+(sy+(ey-sy)*.45)+' '+ex+','+ey;
      var p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('pathLength','1');mmSvg.appendChild(p);mmPaths.push(p);
      var c=document.createElementNS(ns,'circle');c.setAttribute('cx',ex);c.setAttribute('cy',ey);c.setAttribute('r',3.5);mmSvg.appendChild(c);mmDots.push(c);
    });
  }
  function mindmap(p){
    var m=RM?1:seg(p,.2,.85),n=mmNodes.length;
    for(var i=0;i<n;i++){
      var a=i/n*.45,k=seg(m,a,a+.55);
      mmPaths[i].style.strokeDashoffset=1-k;
      var v=seg(k,.55,1);mmDots[i].style.opacity=v;
      mmNodes[i].style.opacity=v;mmNodes[i].style.visibility=v>0.05?'visible':'hidden';
    }
  }

  if(cv)cv.parentElement.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
  if(cv)cv.parentElement.addEventListener('pointerleave',function(){mouse.x=mouse.y=-1e4});


  var $=function(id){return document.getElementById(id)};

  /* ---------- FLEET ---------- */
  var track=$('track'),bar=$('fleetBar');
  document.querySelectorAll('.units').forEach(function(u){for(var i=0;i<+u.dataset.units;i++)u.appendChild(document.createElement('i'))});
  var unitPanels=[].slice.call(document.querySelectorAll('.panel .units'));
  var figImgs=document.querySelectorAll('.tier figure img');
  function fleet(p){
    var max=track.scrollWidth-innerWidth;
    track.style.transform='translate3d('+(-p*max)+'px,0,0)';
    bar.style.transform='scaleX('+p+')';
    unitPanels.forEach(function(u){
      var r=u.getBoundingClientRect(),t=clamp((innerWidth*0.9-r.left)/(innerWidth*0.5),0,1),n=u.children.length;
      for(var i=0;i<n;i++)u.children[i].classList.toggle('lit',i<Math.round(t*n));
    });
    figImgs.forEach(function(im){var r=im.parentNode.getBoundingClientRect();var c=(r.left+r.width/2-innerWidth/2)/innerWidth;im.style.transform='translateX('+(-8-c*8)+'%)'});
  }

  /* ---------- GALLERY ---------- */
  var cols=document.querySelectorAll('.col');
  function gallery(p){cols.forEach(function(c){c.style.transform='translateY('+((p-.5)*+c.dataset.speed*100)+'vh)'})}

  /* ---------- STATS count-up ---------- */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');
    e.target.querySelectorAll('[data-to]').forEach(function(n){var end=+n.dataset.to,start=end>1000?1950:0,t0=null;
      if(RM){n.textContent=end;return}
      (function step(ts){if(!t0)t0=ts;var k=Math.min((ts-t0)/1600,1);n.textContent=Math.round(lerp(start,end,1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)})(performance.now());
    })})},{threshold:.4});
  document.querySelectorAll('.stat').forEach(function(s,i){s.style.transitionDelay=(i*.12)+'s';io.observe(s)});

  /* pause SMIL process demos for reduced motion */
  if(RM)document.querySelectorAll('.card .demo svg').forEach(function(v){v.pauseAnimations&&v.pauseAnimations()});

  /* ---------- LOOP ---------- */
  var scenes={hero:$('hero'),fleet:$('story-fleet'),gallery:$('gallery')};
  var bar0=document.querySelector('.progress');
  function frame(){
    var docP=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);if(bar0)bar0.style.transform='scaleX('+docP+')';
    if(cv){
      /* plays once the section is in view: pellets form the wordmark while the mind map grows out of it */
      if(!heroT0){var hr=scenes.hero.getBoundingClientRect();if(hr.top<innerHeight*.35&&hr.bottom>innerHeight*.5)heroT0=performance.now()}
      heroP=RM?1:(heroT0?clamp((performance.now()-heroT0)/2800,0,1):0);
      if(heroAfter)heroAfter.style.opacity=seg(heroP,.5,.8);
      drawParticles();mindmap(heroP);
    }
    if(track)fleet(prog(scenes.fleet));
    if(!RM&&scenes.gallery)gallery(prog(scenes.gallery));
    requestAnimationFrame(frame);
  }
  function resize(){vh=innerHeight;if(cv){initParticles();layoutMindmap()}}
  addEventListener('resize',function(){clearTimeout(resize.t);resize.t=setTimeout(resize,150)});
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){resize();requestAnimationFrame(frame)});
})();
