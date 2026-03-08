/* ══ LOADER ══ */
(()=>{
  const f=document.getElementById('lf'),p=document.getElementById('lp'),l=document.getElementById('loader');
  let n=0;
  const iv=setInterval(()=>{
    n+=Math.random()*18+4;
    if(n>=100){n=100;clearInterval(iv);f.style.width='100%';p.textContent='100%';
      setTimeout(()=>{l.classList.add('gone');initHero();},700);}
    f.style.width=n+'%';p.textContent=Math.floor(n)+'%';
  },80);
})();

/* ══ CURSOR ══ */
const cd=document.getElementById('cdot'),ca=document.getElementById('caura');
let mx=0,my=0,ax=0,ay=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
(function ac(){ax+=(mx-ax)*.13;ay+=(my-ay)*.13;
  if(cd){cd.style.left=mx+'px';cd.style.top=my+'px';}
  if(ca){ca.style.left=ax+'px';ca.style.top=ay+'px';}
  requestAnimationFrame(ac);})();
document.querySelectorAll('a,button').forEach(el=>{
  const isCta=el.classList.contains('btn-hero')||el.classList.contains('btn-ctam')||el.classList.contains('nav-accent')||el.classList.contains('btn-gold');
  el.addEventListener('mouseenter',()=>{document.body.classList.toggle('c-cta',isCta);document.body.classList.toggle('c-link',!isCta);});
  el.addEventListener('mouseleave',()=>{document.body.classList.remove('c-cta','c-link');});
});

/* ══ HEADER ══ */
const hdr=document.getElementById('hdr');
window.addEventListener('scroll',()=>hdr.classList.toggle('scrolled',window.scrollY>60));

/* ══ MOBILE MENU ══ */
document.getElementById('burger').addEventListener('click',()=>document.getElementById('nav-links').classList.toggle('open'));

/* ══ HERO TITLE ANIMATION ══ */
function initHero(){
  const el=document.getElementById('htitle');
  if(!el)return;
  const words=['EMPOWERING','BUSINESS','GROWTH','WORLDWIDE'];
  const goldWords=['BUSINESS','GROWTH'];
  let html='';
  words.forEach((w,wi)=>{
    if(wi===1||wi===3)html+='<br>';
    [...w].forEach((ch,ci)=>{
      const g=goldWords.includes(w);
      const d=(wi*.065+ci*.03+.15).toFixed(3);
      html+=`<span class="char${g?' gc':''}" style="transition-delay:${d}s">${ch}</span>`;
    });
    if(wi===1)html+='<span class="hspace"> </span>';
  });
  el.innerHTML=html;
  setTimeout(()=>{
    document.querySelectorAll('.char').forEach(c=>{c.style.transform='translateY(0)';c.style.opacity='1';});
    setTimeout(()=>{const s=document.getElementById('hsub');if(s)s.classList.add('vis');},700);
  },80);
}

/* ══ WEBGL GLOBE ══ */
(()=>{
  const c=document.getElementById('wgl');
  if(!c||typeof THREE==='undefined')return;
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(58,c.offsetWidth/c.offsetHeight,.1,100);
  cam.position.z=4;
  const rend=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true});
  rend.setPixelRatio(Math.min(devicePixelRatio,2));
  rend.setSize(c.offsetWidth,c.offsetHeight);
  rend.setClearColor(0,0);

  const globe=new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.8,4),
    new THREE.MeshBasicMaterial({color:0x162060,wireframe:true,transparent:true,opacity:.15}));
  globe.position.set(2.8,0,-1);scene.add(globe);

  const inner=new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.5,2),
    new THREE.MeshBasicMaterial({color:0x080c1e,transparent:true,opacity:.5}));
  inner.position.copy(globe.position);scene.add(inner);

  const ring=new THREE.Mesh(
    new THREE.TorusGeometry(2,.006,8,120),
    new THREE.MeshBasicMaterial({color:0xc8912a,transparent:true,opacity:.35}));
  ring.position.copy(globe.position);ring.rotation.x=Math.PI*.28;scene.add(ring);

  const ring2=new THREE.Mesh(
    new THREE.TorusGeometry(2.3,.004,8,120),
    new THREE.MeshBasicMaterial({color:0x2962e8,transparent:true,opacity:.18}));
  ring2.position.copy(globe.position);ring2.rotation.x=Math.PI*.5;ring2.rotation.z=Math.PI*.15;scene.add(ring2);

  const pg=new THREE.BufferGeometry();
  const pc=180,pp=new Float32Array(pc*3);
  for(let i=0;i<pc;i++){
    const r=2.2+Math.random()*.8,phi=Math.acos(2*Math.random()-1),th=Math.random()*Math.PI*2;
    pp[i*3]=globe.position.x+r*Math.sin(phi)*Math.cos(th);
    pp[i*3+1]=globe.position.y+r*Math.sin(phi)*Math.sin(th);
    pp[i*3+2]=globe.position.z+r*Math.cos(phi);
  }
  pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0x4a90f5,size:.022,transparent:true,opacity:.55}));
  scene.add(pts);

  let t=0,rmx=0,rmy=0;
  document.addEventListener('mousemove',e=>{rmx=(e.clientX/innerWidth-.5)*.35;rmy=(e.clientY/innerHeight-.5)*.18;});
  (function a(){requestAnimationFrame(a);t+=.005;
    globe.rotation.y+=.0028+rmx*.018;globe.rotation.x+=.0007;
    inner.rotation.y-=.002;ring.rotation.z+=.004;ring2.rotation.y+=.003;
    ring.rotation.x=Math.PI*.28+rmy*.4;pts.rotation.y+=.001;
    const s=1+Math.sin(t)*.018;globe.scale.setScalar(s);inner.scale.setScalar(s);
    rend.render(scene,cam);})();
  window.addEventListener('resize',()=>{
    const w=c.offsetWidth,h=c.offsetHeight;
    cam.aspect=w/h;cam.updateProjectionMatrix();rend.setSize(w,h);});
})();

/* ══ SCROLL REVEAL ══ */
const obs=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),i*75);obs.unobserve(e.target);}
  });},{threshold:.06});
document.querySelectorAll('.r,.rl,.rr').forEach(el=>obs.observe(el));

/* ══ BENTO COUNTERS ══ */
const bObs=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    entry.target.querySelectorAll('.b-num[data-c]').forEach(el=>{
      const tgt=parseInt(el.dataset.c),em=el.querySelector('em');
      if(!em)return;
      let n=0;const step=Math.ceil(tgt/50);
      const iv=setInterval(()=>{n=Math.min(n+step,tgt);em.textContent=n;if(n>=tgt)clearInterval(iv);},26);
    });
    bObs.unobserve(entry.target);
  });},{threshold:.4});
const bg=document.getElementById('bento');if(bg)bObs.observe(bg);

/* ══ DRAG SCROLL (Why cards) ══ */
const drag=document.getElementById('why-drag');
if(drag){
  let down=false,sx,sl;
  drag.addEventListener('mousedown',e=>{down=true;sx=e.pageX-drag.offsetLeft;sl=drag.scrollLeft;drag.style.cursor='grabbing';});
  drag.addEventListener('mouseleave',()=>{down=false;drag.style.cursor='none';});
  drag.addEventListener('mouseup',()=>{down=false;drag.style.cursor='none';});
  drag.addEventListener('mousemove',e=>{if(!down)return;e.preventDefault();drag.scrollLeft=sl-(e.pageX-drag.offsetLeft-sx)*1.5;});
}

/* ══ MAGNETIC BUTTONS ══ */
document.querySelectorAll('.btn-hero,.btn-ctam,.btn-gold,.nav-accent').forEach(b=>{
  b.addEventListener('mousemove',e=>{
    const r=b.getBoundingClientRect();
    b.style.transform=`translate(${(e.clientX-(r.left+r.width/2))*.28}px,${(e.clientY-(r.top+r.height/2))*.28}px) scale(1.04)`;
  });
  b.addEventListener('mouseleave',()=>{b.style.transform='';});
});

/* ══ AUDIENCE TABS ══ */
document.querySelectorAll('.atab').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelectorAll('.atab').forEach(t=>t.classList.remove('on'));
    document.querySelectorAll('.aud-panel').forEach(p=>p.classList.remove('on'));
    tab.classList.add('on');
    const panel=document.getElementById('tab-'+tab.dataset.tab);
    if(panel){panel.classList.add('on');setTimeout(()=>obs.observe(panel),10);}
  });
});

/* ══ PARALLAX HERO METRICS ══ */
window.addEventListener('scroll',()=>{
  const m=document.querySelector('.hero-metrics');
  if(m)m.style.transform=`translateY(calc(-50% + ${scrollY*.14}px))`;
});
