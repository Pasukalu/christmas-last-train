(() => {
'use strict';
const $ = s=>document.querySelector(s), all = s=>[...document.querySelectorAll(s)];
const icon = name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const pad = n=>String(n).padStart(2,'0');

const root=document.documentElement;
const animateAllowed=()=>root.dataset.motion==='on';
const easing='cubic-bezier(.2,.8,.19,1)';
function perform(el,frames,duration=520,delay=0){
  if(!el||!animateAllowed()||document.hidden)return;
  return el.animate(frames,{duration,delay,fill:'backwards',easing});
}
function lift(el,delay=0){
  perform(el,[{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],580,delay);
}
function enableMotion(enabled){
  if(root.dataset.motion===(enabled?'on':'off'))return;
  root.dataset.motion=enabled?'on':'off';
  document.dispatchEvent(new CustomEvent('nw-motion',{detail:{enabled}}));
}

const mast=$('#mast'), music=$('#ostAudio'), toggle=$('#sound'), nav=all('#nav a,.passLink');
function menu(open){
  mast.classList.toggle('expanded',open);
  $('#burger').setAttribute('aria-expanded',open);
  $('#burger').setAttribute('aria-label',open?'收起导航':'展开导航');
}
$('#burger').onclick=()=>menu(!mast.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger')) menu(false)});
function scrollState(){
  mast.classList.toggle('solid',scrollY>36);
  $('#lineProgress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
  const active=nav.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.48).pop() || nav[0];
  for(const a of nav){
    if(a===active)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll',scrollState,{passive:true});addEventListener('resize',scrollState);scrollState();
toggle.onclick=()=>window.toggleOST();
function playback(){
  toggle.classList.toggle('on',!music.paused);
  toggle.title=music.paused?'开启原声':'暂停原声';
  toggle.setAttribute('aria-label',toggle.title);
}
music.addEventListener('play',playback);music.addEventListener('pause',playback);

// Draw only light and airborne particles. All positions are in the original
// 1774 x 887 station art, including the mobile object-fit crop.
(() => {
  const home=$('#home'),art=$('.vista img'),lantern=$('.lamplight');
  const canvas=$('#flurry'),ctx=canvas.getContext('2d');
  if(!ctx)return;
  const control=document.createElement('button');
  control.id='atmosphere';
  control.type='button';
  control.setAttribute('aria-controls','flurry');
  $('.platform').append(control);
  let enabled=animateAllowed(),visible=false,raf=0,last=0,t=0,hover=0,lit=false;
  let w,h,scale,left,top,sx,sy,flakes;
  try{const setting=localStorage.getItem('nw1225.motion');if(setting)enabled=setting==='on'}catch{}
  const {sin,cos,PI,random}=Math;
  function sprite(size,draw){
    const el=document.createElement('canvas');
    el.width=el.height=size;
    draw(el.getContext('2d'),size);
    return el;
  }
  function disc(c,x,y,r,colors){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    colors.forEach(([k,col])=>g.addColorStop(k,col));
    c.fillStyle=g;
    c.fillRect(x-r,y-r,2*r,2*r);
  }
  const glow=sprite(192,c=>disc(c,96,96,96,[[0,'#ffeba7'],[.2,'#ffc95b98'],[.55,'#ff8f2734'],[1,'#ff841300']]));
  const soft=sprite(64,c=>disc(c,32,32,32,[[0,'#fff'],[.3,'#e0f5ffcf'],[.6,'#ceeeff7a'],[1,'#adcfff00']]));
  const sharp=sprite(24,c=>disc(c,12,12,12,[[0,'#fff'],[.45,'#fffcf3'],[.8,'#d6f2ff77'],[1,'#fff0']]));
  const glint=sprite(64,c=>{
    c.translate(32,32);c.fillStyle='#fff9e0';
    for(let i=0;i<4;i++){
      c.rotate(PI/2);c.beginPath();c.moveTo(0,31);c.lineTo(-2,0);c.lineTo(2,0);c.fill();
    }
  });
  // Bake three billows once instead of allocating gradients per frame.
  const steam=Array.from({length:3},()=>sprite(128,c=>{
    for(let i=0;i<25;i++){
      const a=random()*2*PI,r=random()*30;
      disc(c,64+cos(a)*r,64+sin(a)*r,18+random()*16,[[0,'#fff9ec99'],[.5,'#e1edff54'],[1,'#b7dfff00']]);
    }
  }));
  const curtain=sprite(128,c=>{
    const g=c.createLinearGradient(0,0,0,128);
    g.addColorStop(0,'#1069ff00');g.addColorStop(.5,'#13bcff40');
    g.addColorStop(.87,'#13ffddcc');g.addColorStop(1,'#16f4d100');
    c.fillStyle=g;c.fillRect(0,0,128,128);
  });
  const stars=[[428,123],[802,38],[921,203],[991,294],[1288,39],[173,109],[665,293],[1301,80],[163,286],[1207,113],[1074,746],[1514,173],[1613,61],[590,661]];
  function image(stamp,x,y,r,opacity){
    ctx.globalAlpha=opacity;
    ctx.drawImage(stamp,x-r,y-r,r*2,r*2);
  }
  function resize(){
    const rect=home.getBoundingClientRect(),box=art.getBoundingClientRect();
    w=rect.width;h=rect.height;
    if(!w||!h)return;
    scale=Math.min(devicePixelRatio||1,1.5,Math.sqrt(2100000/(w*h)));
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
    const css=getComputedStyle(art);
    const [ax,ay]=css.objectPosition.split(' ').map(v=>parseFloat(v)/100);
    sx=box.width/1774;sy=box.height/887;
    if(css.objectFit==='cover')sx=sy=Math.max(sx,sy);
    left=box.left-rect.left+(box.width-1774*sx)*ax;
    top=box.top-rect.top+(box.height-887*sy)*ay;
    flakes=Array.from({length:Math.min(240,Math.round(w*h/5200)+35)},(_,i)=>{
      const near=i%13===0,depth=near?1.4+random()*.7:.2+random()*.8;
      return {x:random()*w,y:random()*h,r:near?depth*4:depth*2.3+1,depth,near,phase:random()*6.28};
    });
  }
  function sky(){
    // Vertical rays follow the two folds of the aurora. Their height, lower
    // edge, and intensity drift independently as the curtain passes.
    for(let k=0;k<2;k++){
      for(let i=0;i<128;i++){
        const u=i/128,x=565+u*416+95*k;
        const wave=sin(u*9-1.1*t+k)+.35*sin(u*25+t);
        const y=306-223*u+wave*14-58*k+30*sin(5*u+k+t*.5);
        const height=135+44*cos(u*17-t*.9);
        ctx.globalAlpha=sin(PI*u)*(.18+.12*cos(u*13-1.75*t)+.05*sin(3*i+t));
        ctx.drawImage(curtain,x,y-height,3.7,height);
      }
    }
    for(const [x,y] of stars){
      const flash=(.5+.5*cos(x*1.4+t*(1.55+y%5*.35)))**5;
      if(flash>.015)image(glint,x,y,6+flash*15,flash*.94);
    }
  }
  function engine(){
    // Warm light at the base cools to a soft blue plume as each puff rises.
    ctx.globalCompositeOperation='source-over';
    for(let i=0;i<26;i++){
      const u=(i/26+t*.30)%1,angle=7*u+i*3.9;
      const x=772+144*u*u+18*u*sin(angle)+15*u*sin(2*t+u);
      const y=519-159*u+u*15*cos(angle);
      image(steam[i%3],x,y,11+65*u,sin(PI*u)**.85*(.17+.11*sin(i*3.8)));
    }
    ctx.globalCompositeOperation='lighter';
    image(glow,777,510,31,.16+.09*sin(t*4));
    image(glow,801,603,100,.26+.14*cos(t*1.8));
    image(glint,801,603,24,.55+.32*cos(t*1.8));
  }
  function lamps(){
    const flame=.62+.17*sin(2.4*t)+.09*sin(6*t)+.045*cos(12*t);
    image(glow,1520,172,68,flame*.57);
    image(glow,980,511,147+hover*45,flame*.74+hover*.23);
    image(glow,996,806,128,flame*.24);
    for(let i=0;i<40;i++){
      const u=(i/40+t*(.21+.017*(i%6)))%1;
      const x=980+sin(i*7.6)*(65+80*u)+u*27*sin(t+i*3);
      const y=584-u*247+20*sin(6*i);
      const life=sin(PI*u)**1.25;
      image(glow,x,y,5+hover*4,life*.73);
      image(sharp,x,y,1.5+hover,life*.85);
    }
  }
  function frame(now){
    raf=requestAnimationFrame(frame);
    if(now-last<28||!w||!h)return;
    const dt=Math.min(.064,(now-last)*.001);
    last=now;t+=dt;hover+=((lit?1:0)-hover)*dt*5;
    ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w+1,h+1);
    ctx.save();
    ctx.translate(left,top);ctx.scale(sx,sy);
    ctx.globalCompositeOperation='lighter';
    sky();
    if(left+739*sx<w&&left+970*sx>0)engine();
    lamps();
    ctx.restore();
    for(const f of flakes){
      f.x+=dt*(20+18*sin(t*.72+f.phase)+8*cos(t*.5))*f.depth;
      f.y+=dt*(49+10*sin(t+f.phase))*f.depth;
      if(f.y>h+f.r){f.y=-f.r;f.x=random()*w}
      if(f.x>w+f.r)f.x=-f.r;
      image(f.near?soft:sharp,f.x,f.y,f.r,(f.near?.31:.68)*(.75+.24*cos(t*1.7+f.phase)));
    }
  }
  function sync(){
    const run=enabled&&visible&&!document.hidden&&!$('#popup').open;
    home.classList.toggle('ambient-on',enabled);
    home.classList.toggle('ambient-idle',!run);
    enableMotion(enabled);
    const label=enabled?'暂停全站动效':'开启全站动效';
    control.title=label;control.setAttribute('aria-label',label);
    control.innerHTML=enabled?'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>':icon('play');
    cancelAnimationFrame(raf);
    if(run){last=performance.now();raf=requestAnimationFrame(frame)}else if(!enabled)ctx.clearRect(0,0,w,h)
  }
  control.onclick=()=>{
    enabled=!enabled;
    try{localStorage.setItem('nw1225.motion',enabled?'on':'off')}catch{}
    sync();
  };
  lantern.addEventListener('pointerenter',()=>{lit=true});
  lantern.addEventListener('pointerleave',()=>{lit=false});

  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe($('#popup'),{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(home);
  const sizeObserver=new ResizeObserver(resize);
  sizeObserver.observe(home);sizeObserver.observe(art);
  $('.vista').addEventListener('animationend',resize);
  resize();sync();
})();

const pop=$('#popup'),inside=$('#inside');
let cleanup=()=>{},slide=null;
function modal(html,type=''){
  cleanup();cleanup=()=>{};slide=null;
  inside.className=type;inside.innerHTML=html;
  if(!pop.open)pop.showModal();
  const content=inside.querySelector('.note,video,.expanded-img');
  perform(content,[{opacity:0,translate:'0 12px',scale:'.97'},{opacity:1,translate:'0 0',scale:'1'}],350);
  if(inside.querySelector('.seal'))lift(inside.querySelector('.note p'),160);
  inside.scrollTop=0;
}
function suspend(){
  window.ostFilm(true);
}
pop.addEventListener('close',()=>{
  cleanup();cleanup=()=>{};slide=null;
  const player=inside.querySelector('video');
  if(player){player.pause();player.removeAttribute('src');player.load()}
  inside.replaceChildren();
  if(player)window.ostFilm(false);
});
$('.dismiss').onclick=()=>pop.close();
pop.onclick=e=>{if(e.target===pop||e.target.closest('[data-dismiss]'))pop.close()};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false);
  if(pop.open && slide && (e.key==='ArrowLeft'||e.key==='ArrowRight'))slide(e.key==='ArrowLeft'?-1:1);
});
function note(en,title,body){
  modal('<div class="note"><div class="overline">'+en+'</div><h2 id="modalTitle">'+title+'</h2>'+body+'</div>');
}
function letter(){
  note('NORTH WINDOW MAIL　/　1225','给靠窗的旅人',
  '<p>见信好，我是今晚的列车长杜松。</p><p>小满七岁那年，在窗上画了一颗星星。她说，雪下得再大，爸爸也认得回家的路。</p><p>我有几封迟到的信，想请你陪我送一趟。别担心，靠窗的座位一直给你留着。</p><p style="text-align:right">平安夜，23:45　 ·　 杜松</p><a class="foil" data-dismiss href="#route">跟杜松上车 '+icon('arr')+'</a>');
}
$('.lamplight').onclick=$('#mailOpen').onclick=letter;
$('#guide').onclick=()=>note('VIBE LAB　 /　 PICO SPACE PRO','在你的房间里启程',
 '<p><strong>01　在 Vibe Lab 搜索《圣诞末班车》</strong><br>游戏仅支持 PICO Space Pro。请在头显中打开 Vibe Lab，搜索并安装游戏。</p><p>游戏支持坐姿和舒适模式。无需扫描房间，找到左侧的雪景窗，看看窗外的星桥。</p><p><strong>02　选一张车票</strong><br>想先试一试，可以选 3 分钟快速体验或三站速览。完整旅程共有三章 24 关。</p><p><strong>03　留在车上看雪</strong><br>通关后，在「晚安，旅人」里选择 10 分钟、20 分钟或不限时的陪伴旅程。</p><button data-dismiss class="outlineLink">知道了</button>');
const films={
  concept:['留一盏灯','概念 PV','00:27'],
  mr:['开进房间的音乐盒','MR 实机演示','01:30']
};
for(const btn of all('[data-film]'))btn.onclick=()=>{
  const key=btn.dataset.film,[name,type,length]=films[key],src='assets/films/'+key;
  suspend();
  modal('<h2 id="modalTitle">《'+name+'》</h2><video controls playsinline autoplay poster="'+src+'.webp" src="'+src+'.mp4" aria-label="'+name+'"></video><div class="filmLabel">圣诞末班车　·　'+type+'　 /　'+length+'</div>');
  const movie=inside.querySelector('video');
  movie.addEventListener('play',()=>window.ostFilm(true));
  movie.addEventListener('ended',()=>window.ostFilm(false));
  movie.addEventListener('error',()=>window.ostFilm(false),{once:true});
  movie.play().catch(()=>window.ostFilm(false));
};

// The four short web interactions mirror objects in the game.
const stops=[
  ['留灯巷','Lantern Lane',2,'七岁的小满趴在窗前。爸爸的末班车晚点了，她想把整条巷子都点亮，好让他一眼认出家。','点亮窗灯','爸爸，我给你留了灯。'],
  ['风铃桥','Chime Bridge',4,'十年后，桥上的风铃又响了。低、高、中。小满听得出来，那是爸爸回家时敲门的声音。','敲响风铃','隔着风雪，我也认得你的声音。'],
  ['北星台','North Star',6,'二十八年过去，小满终于戴上了车长帽。转动星盘，让北极星带着 1225 号列车驶过最后一座桥。','校准星盘','这一次，换我来接你。'],
  ['第零站','Station Zero',7,'时刻表上没有这一站。把旧车票、布狐狸、小屋和全家福摆回餐桌，听四段旋律在房间里重逢。','打开回信','迟到了二十八年，终于到家了。']
];
let station=0;
const solved=new Set();
try{for(const k of JSON.parse(localStorage.getItem('nw1225.stamps')||'[]'))if([0,1,2,3].includes(k))solved.add(k)}catch{}
function updateRail(){
 all('[data-stop]').forEach((b,i)=>{
   b.setAttribute('aria-pressed',i===station);
   b.classList.toggle('solved',solved.has(i));
 });
 $('#puzzle').innerHTML=icon(solved.has(station)?'stamp':'star')+stops[station][4]+(solved.has(station)?' · 已盖章':'');
}
let seq=0;
function stationAt(i){
  const previous=station;
  const ticket=++seq;
  station=i;
  const [name,en,id,text]=stops[i];
  const box=$('#memoryText');
  box.innerHTML='<h2>'+name+'<small>'+en+'</small></h2><p>'+text+'</p>';
  const scenery=$('.storyscape'),rail=$('#railway');
  const direction=Math.sign(i-previous);
  rail.style.setProperty('--stop',i);
  if(direction){
    const src='assets/art/a'+id+'.webp';
    const photo=new Image();photo.alt='';photo.src=src;
    photo.decode().then(()=>{
      if(ticket!==seq)return;
      const old=scenery.querySelector('img:last-of-type');
      scenery.replaceChildren(old,photo);
      const transition=perform(photo,[{opacity:0},{opacity:1}],660);
      if(transition)transition.finished.then(()=>old.remove()).catch(()=>old.remove());
      else old.remove();
    }).catch(()=>{if(ticket===seq)scenery.querySelector('img:last-of-type').src=src});
    const marker=rail.querySelectorAll('button')[i];
    perform(marker.querySelector('em'),[{translate:'0 0'},{translate:'0 -6px'},{translate:'0 0'}],500);
    perform(box.querySelector('h2'),[{opacity:0,translate:(direction*24)+'px 0'},{opacity:1,translate:'0 0'}],570);
    lift(box.querySelector('p'),90);
  }
  updateRail();
}
all('[data-stop]').forEach((b,i)=>b.onclick=()=>stationAt(i));stationAt(0);
let soundCtx;
function ring(i){
 try{
  soundCtx??=new AudioContext();soundCtx.resume();
  const t=soundCtx.currentTime;
  [1,2.01,3.02].forEach((f,k)=>{
    const osc=soundCtx.createOscillator(),gain=soundCtx.createGain();
    osc.frequency.value=[392,493.88,587.33,784][i]*f;
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.115/(k+1),t+.015);gain.gain.exponentialRampToValueAtTime(.0001,t+1.65/(k+1));
    osc.connect(gain);gain.connect(soundCtx.destination);osc.start();osc.stop(t+1.7);
  });
 }catch{}
}
function collect(){
 const s=stops[station];solved.add(station);updateRail();
 try{localStorage.setItem('nw1225.stamps',JSON.stringify([...solved]))}catch{}
 const end=station===3;
 note('NORTH WINDOW　 /　 '+solved.size+' OF 4',end?'杜松的回信':s[0]+' · 已盖章',
 '<img class="seal" src="assets/art/a'+(13+station)+'.webp" alt="车站邮戳"><p style="text-align:center">'+(end?'迟到了二十八年，终于到家了。<br>汤还热着，今天也给你留了座。<br>—— 杜松':s[5])+'</p>'+
 (end?'':'<button class="foil" id="nextStop">下一站　'+stops[station+1][0]+icon('arr')+'</button>')+
 '<a class="outlineLink" data-dismiss href="#ticket" id="useWish">把这句话印上车票 '+icon('stamp')+'</a>');
 if(!end)$('#nextStop').onclick=()=>{pop.close();stationAt(station+1)};
 $('#useWish').onclick=()=>{wish.value=s[5];wish.dataset.personal='yes';draw()};
}
$('#puzzle').onclick=()=>{
 if(station===3)return collect();
 const tips=['从左到右，依次点亮三扇窗。','按「低 · 高 · 中」敲出爸爸的暗号。','轻点星盘，转动金色指针，让它指向正北。'];
 const title=stops[station][4];
 note('POSTMARK　 /　 0'+(station+1),title,'<p style="text-align:center">'+tips[station]+'</p><div id="mini"></div><div id="answer" aria-live="polite"></div>');
 const game=$('#mini'),answer=$('#answer');
 let count=0,timer,done=false;
 cleanup=()=>clearTimeout(timer);
 function win(){done=true;answer.textContent='邮戳已收集';timer=setTimeout(collect,620)}
 if(station===2){
   game.innerHTML='<div class="dial"><b>N</b><div class="pointer" style="transform:rotate(135deg)"></div><button aria-label="顺时针转动 45 度"></button></div>';
   $('.dial button').onclick=()=>{
    if(done)return;
    const deg=135+45*(++count);$('.pointer').style.transform='rotate('+deg+'deg)';ring(count%4);
    if(deg===360)win();
   };return;
 }
 const bell=station===1,order=bell?[0,2,1]:[0,1,2];
 if(!bell)game.classList.add('windowGame');
 const keys=(bell?['低','中','高']:['一','二','三']).map((key,i)=>{
   const b=document.createElement('button');b.textContent=key;
   if(!bell)b.style.left=[16,38,60][i]+'%';
   b.onclick=()=>{
     if(done)return;
     ring(i);
     perform(b,bell?[{rotate:'0deg'},{rotate:'15deg'},{rotate:'-10deg'},{rotate:'6deg'},{rotate:'0deg'}]:[{scale:'.82'},{scale:'1.16'},{scale:'1'}],440);

     if(i===order[count]){
      b.classList.add('flash');count++;answer.textContent=count+' / 3';
      if(count===3)win();
     }else{
      answer.textContent='再试一次';perform(answer,[{translate:'-5px 0'},{translate:'5px 0'},{translate:'-3px 0'},{translate:'0 0'}],320);count=0;keys.forEach(k=>k.classList.remove('flash'));
     }
   };
   game.append(b);return b;
 });
};


// A single selector drives both the postcard fan and its full-size viewer.
const groups=[
  [['assets/art/station.webp','平安夜 · 末班车'],...['请上车，旅人','三扇窗','窗上的星星','风铃桥','手电筒的暗号','寻找北方','零点的星桥','第六个音符','站台的约定','未来的光','今年一起回家','纸飞机','三盏灯'].map((n,i)=>['assets/art/a'+i+'.webp',n])],
  ['狐狸车长','极光下的列车','窗上有一颗星','风铃桥的暗号','午夜的星桥','请上车，旅人','房间里的车站','第零站的回信','还热着的栗子','晚安，旅人','等你上车','下一站，是谁在等你？'].map((n,i)=>['assets/img/night'+pad(i+1)+'.webp',n]),
  Object.entries({'feat-01-snow-window':'虚实雪景与窗外奇观','feat-02-time-rewind':'时间回溯与第四封信','feat-03-return-train':'桌面回程与全程金票','feat-04-quartet-vinyl':'第零站与黑胶','feat-05-entrances':'三种启程方式','feat-06-ending-ticket':'手写寄语与隐藏结局','feat-capsule':'黄铜钟与时间胶囊','char-overview':'四时光影','char-juniper':'狐狸车长杜松','char-family':'小满与爸爸','world-chapters':'三章旅程','kv-hero':'雪夜车厢','poster-vertical':'房间里的音乐盒','cover-square':'星桥列车'}).map(([n,t])=>['assets/img/'+n+'.webp',t])
];
const prints=$('.prints');
let category=0,index=0;
function gallery(delta=0){
 const items=groups[category],len=items.length;
 index=(index+delta+len)%len;
 const [src,title]=items[index];
 const old=new Map([...prints.children].map(b=>[b.firstChild.getAttribute('src'),b]));
 const buttons=[-1,1,0].map(dir=>{
   const [path,name]=items[(index+dir+len)%len];
   const b=old.get(path)||document.createElement('button');
   b.className=dir<0?'before':dir>0?'after':'current';
   if(!b.firstChild)b.innerHTML='<img loading="lazy" draggable="false" alt="'+name+'" src="'+path+'">';
   b.setAttribute('aria-label',(dir?'切换至':'放大查看')+name);
   b.onclick=()=>dir?gallery(dir):viewArt();return b;
 });
 for(const b of old.values())if(!buttons.includes(b))b.remove();
 for(const b of buttons){
   if(b.parentElement!==prints){
     prints.append(b);
     if(old.size)perform(b,[{opacity:0,translate:(delta*100)+'px 0'},{opacity:b.classList.contains('current')?1:.47,translate:'0 0'}],540);
   }
 }
 if(old.size)lift($('.cap'));
 $('.cap').innerHTML='<span>'+pad(index+1)+'　/　'+pad(len)+'</span>'+title;
 all('[data-category]').forEach((b,i)=>b.setAttribute('aria-pressed',i===category));
}
function viewArt(){
 const [src,title]=groups[category][index];
 modal('<h2 id="modalTitle">'+title+'</h2><img class="expanded-img" src="'+src+'" alt="'+title+'"><a class="save" href="'+src+'" download="'+title+'.webp">保存原图 ↓</a><button class="turn prev" aria-label="上一张">'+icon('arr')+'</button><button class="turn next" aria-label="下一张">'+icon('arr')+'</button>','imageView');
 slide=d=>{gallery(d);viewArt()};
 $('#inside .prev').onclick=()=>slide(-1);$('#inside .next').onclick=()=>slide(1);
}
$('.carousel .prev').onclick=()=>gallery(-1);$('.carousel .next').onclick=()=>gallery(1);
all('[data-category]').forEach((b,i)=>b.onclick=()=>{category=i;index=0;gallery()});
function swipe(el,act){
 let start;
 el.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
 el.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.6)act(dx<0?1:-1);
  start=null;
 },{passive:true});
}
swipe(prints,gallery);swipe(inside,d=>slide?.(d));gallery();

// Offline-friendly postcard printing. Local file URLs need embedded plates to export canvas data.
const wishes={reunion:'迟到了二十八年，终于到家了。',pastpass:'小满，窗边那盏灯，爸爸看见了。',futurepass:'下一站，换我去站台接你。',goldpass:'三封回信，一盏为你留的灯。'};
const card=$('#card'),ctx=card.getContext('2d'),wish=$('#wish'),author=$('#author'),serial=$('#serial'),save=$('#custom button'),msg=$('#passNote');
let key='reunion',plate;
function draw(){
 $('#len').textContent=wish.value.length+' / 24';
 if(!plate?.naturalWidth)return;
 ctx.clearRect(0,0,1664,656);ctx.drawImage(plate,0,0,1664,656);
 ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.shadowColor='#0007';ctx.shadowBlur=6;ctx.shadowOffsetY=3;
 function line(txt,size,y,w,c){
   const face='px "Songti SC","SimSun","Microsoft YaHei",serif';
   ctx.font='600 '+size+face;
   const scale=Math.min(1,w/ctx.measureText(txt).width);
   ctx.font='600 '+(size*scale)+face;ctx.fillStyle=c;
   ctx.fillText(txt,653,y,w);
 }
 line(wish.value.trim()||wishes[key],56,446,1040,'#fff0cf');
 line((author.value.trim()||'北窗旅人')+'     /     No. '+(serial.value.trim()||'1225-2345'),34,568,940,'#ffd08b');
 ctx.shadowColor='transparent';
}
function choose(k){
 if(!wish.value.trim()||(!wish.dataset.personal && Object.values(wishes).includes(wish.value)))wish.value=wishes[k];
 key=k;save.disabled=true;
 all('#swatches button').forEach(b=>b.setAttribute('aria-pressed',k===b.dataset.key));
 const changing=!!plate;
 const img=plate=new Image();
 img.onload=()=>{if(plate===img){
   draw();
   if(changing)perform(card,[{opacity:.65,translate:'-15px 8px',rotate:'-3deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],460);
   save.disabled=false;msg.textContent='仅在本机生成 PNG 图片'}};
 img.onerror=()=>{if(plate===img)msg.textContent='票面未载入，请重新选择'};
 img.src=window.ticketArt?.[key]||'assets/img/ticket-'+key+'.jpg';
}
if(location.protocol==='file:'){
 const script=document.createElement('script');script.src='plates.js';script.onload=()=>choose(key);document.head.append(script);
}else choose(key);
all('#swatches button').forEach(b=>b.onclick=()=>choose(b.dataset.key));
$('#custom').oninput=draw;
$('#custom').onsubmit=e=>{
 e.preventDefault();if(save.disabled)return;
 draw();
 const filename='圣诞末班车-'+(serial.value.trim().replace(/[^a-z0-9_-]/gi,'')||'1225')+'.png';
 card.toBlob(blob=>{
   if(!blob)return;
   const url=URL.createObjectURL(blob);
   modal('<h2 id="modalTitle">车票已印好，旅途愉快</h2><img class="expanded-img" src="'+url+'" alt="个人纪念票"><a class="save" href="'+url+'" download="'+filename+'">保存纪念票 PNG ↓</a><p class="filmLabel">点击上方链接下载，或长按图片保存</p>');
   perform(inside.querySelector('.expanded-img'),[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],660);
   lift(inside.querySelector('.save'),290);
   cleanup=()=>URL.revokeObjectURL(url);

 },'image/png');
};
})();

// Mix the two room captures without losing native range and keyboard gestures.
(() => {
 const range=document.getElementById('compare');
 const layer=document.getElementById('layer');
 const story=document.getElementById('spaceStory');
 const scenes=[
  [24,layer.alt,story.textContent],
  [12,'列车驶入极光下的雪村','检完票，卧室变成了车厢。窗前是飘雪的村庄，桌上跑着一列小火车。拨动黄铜钟，回到记忆里的平安夜。'],
  [32,'第零站的圣诞树','列车开回房间，桌面多了一棵圣诞树。找回四件旧物，一件一件摆好，听它们合奏一首回家的曲子。']
 ];
 range.oninput=()=>range.closest('.glass').style.setProperty('--split',range.value+'%');
 const tabs=document.querySelectorAll('.roomTabs button');
 tabs.forEach((btn,i)=>btn.onclick=()=>{
   tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   const [id,alt,copy]=scenes[i];
   layer.onload=()=>{
     if(document.documentElement.dataset.motion==='on'){
       layer.animate([{opacity:.08},{opacity:1}],{duration:480});
     }
   };
   layer.src='assets/art/room'+id+'.webp';
   layer.alt=alt;story.textContent=copy;
   if(document.documentElement.dataset.motion==='on'){
     story.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:410,easing:'ease-out'});
   }
   if(range.valueAsNumber<40){range.value=72;range.oninput()}
 });
})();

// Unveil each chapter from its own focal point, once. Navigation remains native.
(() => {
 const root=document.documentElement,active=()=>root.dataset.motion==='on'&&!document.hidden;
 const popup=document.querySelector('#popup');
 const chapters=new IntersectionObserver(entries=>{
   for(const e of entries){
     e.target.classList.toggle('in-scene',e.isIntersecting);
     if(!e.isIntersecting || !active() || e.target.dataset.shown)continue;
     e.target.dataset.shown='yes';
     const parts=e.target.querySelectorAll('.storycopy,#railway,.chap,.reel,.film-credit,.porthole,.exhibit,.categories,.carousel,.counter .desk,#custom');
     parts.forEach((el,n)=>el.animate([{opacity:.05,translate:'0 26px'},{opacity:1,translate:'0 0'}],{duration:620,delay:n*85,easing:'cubic-bezier(.19,1,.4,1)',fill:'backwards'}));
   }
 },{threshold:.12});
 document.querySelectorAll('main>section').forEach(el=>chapters.observe(el));
 // Short muted excerpts load only on a deliberate hover or keyboard focus.
 for(const reel of document.querySelectorAll('.reel')){
   const frame=reel.querySelector('.frame');
   const clip=document.createElement('video');
   clip.muted=true;clip.playsInline=true;clip.loop=true;clip.preload='none';
   clip.setAttribute('aria-hidden','true');clip.tabIndex=-1;frame.prepend(clip);
   let timer,inside=false;
   function stop(){
     clearTimeout(timer);inside=false;
     clip.pause();frame.classList.remove('screening');
   }
   function cue(){
     if(!active()||popup.open||navigator.connection?.saveData)return;
     clearTimeout(timer);inside=true;
     timer=setTimeout(()=>{
       if(!inside||!active()||popup.open)return;
       if(!clip.src)clip.src='assets/films/'+reel.dataset.film+'-teaser.webm';
       clip.play().then(()=>{if(inside)frame.classList.add('screening')}).catch(stop);
     },280);
   }
   reel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')cue()});
   reel.addEventListener('focus',()=>{if(reel.matches(':focus-visible'))cue()});
   reel.addEventListener('pointerleave',stop);reel.addEventListener('blur',stop);
   reel.addEventListener('click',stop);
   document.addEventListener('visibilitychange',stop);document.addEventListener('nw-motion',stop);
   new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop()}).observe(reel);
 }
})();
