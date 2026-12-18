(() => {
  'use strict';

  /* ============================================================
     1. DATA CATALOGS
     ============================================================ */
  const VIDEOS = {
    gameplay: {
      src: './assets/video/pv-gameplay.mp4',
      poster: './assets/img/kv-hero.webp',
      tag: 'MR REALTIME CAPTURE · 90 SECONDS',
      title: '《开进房间的音乐盒》MR 实机演示',
      desc: '戴上 PICO，真实房间不会消失，而是在漫天飞雪中化作一座可以走进去的圣诞夜音乐盒。本片融合概念镜头与 PICO Spatial 实机录屏，配乐与空间音效均来自项目原声。',
      highlights: [
        '左墙无遮挡景深雪景窗，支持自由拖动、旋转与召回',
        '极光与满月下轰鸣驶过的 6 米物理轨道星桥列车',
        '四件旧物唤醒钢琴 / 弦乐 / 钟琴 / 八音盒分轨四重奏',
        '通关后把木轨拖上现实桌面，迎接挥手的杜松与全程金票'
      ],
      quote: '「那晚我们坐齐了，今天也给你留了座。」'
    },
    concept: {
      src: './assets/video/pv-concept.mp4',
      poster: './assets/img/cover-square.webp',
      tag: 'OFFICIAL CONCEPT PV · 27 SECONDS',
      title: '《留一盏灯》官方概念预告 PV',
      desc: '当平安夜的钟声指向 23:45，狐狸车长「杜松」提着黄铜马灯在风雪中向你招手。1225 号列车穿过极光与雪夜驶入房间，带你重返跨越 28 年的三段圣诞夜回忆。',
      highlights: [
        '1998 留灯巷、2008 风铃桥、2026 北星台与第零站全篇意象',
        '手绘童话绘本光影与真实房间空间计算的温暖融合',
        '由项目原创主题曲《The Last Christmas Train》全程配乐',
        '送给每一个在冬天想家、期待窗边暖灯的人'
      ],
      quote: '「愿每一盏平安夜亮着的窗灯，都能等到归家的人。」'
    },
    short: {
      src: './assets/video/pv-short.mp4',
      poster: './assets/img/feat-01-snow-window.webp',
      tag: 'HIGHLIGHT REEL · 32 SECONDS',
      title: '《1225 号启程》30 秒速览短片',
      desc: '快速一览《圣诞末班车》的核心 MR 场景与空间解谜体验——无需扫描房间，在书桌或床边坐着即可启程。',
      highlights: [
        '30 秒快速浏览检票登车、窗景奇观与车厢互动',
        '轻量高码率封装，移动端 4G/5G 网络即点即播',
        '支持在应用内直接通过「快速体验」3 分钟畅玩高潮'
      ],
      quote: '「今年平安夜，1225 号列车为你留了座。」'
    }
  };

  const ERAS = {
    '1998': {
      img: './assets/img/world-chapters.webp',
      badge: 'CHAPTER 01 · 1998 · 留灯巷',
      title: '七岁的小满，为晚归的爸爸留了一盏灯',
      desc: '暴雪平安夜，爸爸说会搭末班车回来。列车晚点，父女错过；七岁的小满在结霜的木窗上画下星星，点亮巷口暖灯。你将通过窗灯暗号、结霜画星与信件投递，重拾那夜的微光。',
      tags: ['窗灯暗号解谜', '结霜窗连星手绘', '配乐：03 Leave a Light']
    },
    '2008': {
      img: './assets/img/feat-02-time-rewind.webp',
      badge: 'CHAPTER 02 · 2008 · 风铃桥',
      title: '记住「低 · 高 · 中」，那是爸爸回家的暗号',
      desc: '十七岁那年平安夜，雪落满风铃桥。三只黄铜风铃随寒风轻响，手电光束划破夜雾。拨动车厢黄铜钟，可在 1998、2008、2026 与第零站间瞬时回溯，并循着知更鸟叮咛寻回遗失的第四封信。',
      tags: ['风铃记忆暗号', '手电光束节奏', '黄铜钟时间回溯', '配乐：04 Knock Three Times']
    },
    '2026': {
      img: './assets/img/feat-04-quartet-vinyl.webp',
      badge: 'CHAPTER 03 · 2026 · 北星台',
      title: '三十五岁的小满，亲手接过星盘与车长帽',
      desc: '二十八年后的平安夜，小满带着三张车票踏上北星台。转动三环黄铜星盘、拉响鸣笛，驾着 1225 号列车穿过极光石桥，驶向地图上并不存在的终点站。',
      tags: ['三环星盘矩阵联动', '信号鸣笛与邮格分拣', '配乐：05 North Star']
    },
    zero: {
      img: './assets/img/feat-06-ending-ticket.webp',
      badge: 'CHAPTER 04 · 不存在的第零站',
      title: '把散落的一夜，亲手摆回真实房间的餐桌',
      desc: '四件褪色的旧物（小屋、全家福、旧车票、布狐狸）散落在真实房间。每归位转正一件，钢琴、弦乐、钟琴、八音盒便叠加响起；对照双窗口「旅行手账」与「车载黑胶」破解三声暗号，推开那扇温着热汤的家门。',
      tags: ['四轨分轨四重奏', '双系统窗口解谜', '隐藏结局「今年一起回家」', '手写定制纪念票']
    },
    v42: {
      img: './assets/img/feat-03-return-train.webp',
      badge: 'VERSION 4.2.0 · 晚安，旅人',
      title: '水晶球微缩世界 × 通关后「陪伴旅程」',
      desc: '4.2.0 全新加入可双击拉近细赏的水晶球微缩铁路、杜松头/双耳/尾巴独立交互与终章摘帽挥别演出；通关后可随时开启 10/20 分钟或不限时「陪伴旅程」，在雪村、星光冰湖、极光山谷间静享音乐，更有 12 月 25 日圣诞专属礼物。',
      tags: ['水晶球微缩铁路', '杜松头耳尾交互', '星光冰湖陪伴旅程', '12月25日圣诞礼物']
    }
  };

  const GALLERY_ITEMS = [
    { src: './assets/img/kv-hero.webp', cat: 'poster', catLabel: '主视觉 KV', title: '01 · 主视觉横版 KV（v4.2.0）', desc: '暖灯车厢、提灯杜松、月夜雪村与 1225 号列车启程画面' },
    { src: './assets/img/cover-square.webp', cat: 'poster', catLabel: '绘本封面', title: '11 · 拱形木窗绘本主封面', desc: '极光满月、星桥列车与提灯狐狸车长杜松定制插画' },
    { src: './assets/img/poster-vertical.webp', cat: 'poster', catLabel: '竖版海报', title: '02 · MR 真实房间主海报', desc: '黄铜钟、左墙雪景窗、第四封信、杜松与双路演入口实机全景' },
    { src: './assets/img/feat-01-snow-window.webp', cat: 'feature', catLabel: '亮点 01 · 虚实奇观', title: '03 · 左墙景深雪景窗 × 6 米星桥列车', desc: '真实卧室自由摆放的飘雪木窗，与窗外极光下轰鸣驶过的三维列车' },
    { src: './assets/img/feat-02-time-rewind.webp', cat: 'feature', catLabel: '亮点 02 · 时光回溯', title: '04 · 黄铜钟时间回溯 × 遗失的第四封信', desc: '拖动黄铜钟穿梭四个年份，循着知更鸟寻回火漆信封与回忆暗房' },
    { src: './assets/img/feat-03-return-train.webp', cat: 'feature', catLabel: '亮点 03 · 返程典藏', title: '05 · MR 桌面回程小火车 × 全程金票', desc: '把木轨拖上现实桌面迎接杜松亲笔回信，集齐三封解锁烫金典藏票' },
    { src: './assets/img/feat-04-quartet-vinyl.webp', cat: 'feature', catLabel: '亮点 04 · 空间音乐', title: '06 · 第零站分轨四重奏 × 双窗口黑胶', desc: '四件旧物层层唤醒四重奏，对照音柱波形选出爸爸的平安夜唱片' },
    { src: './assets/img/feat-05-entrances.webp', cat: 'feature', catLabel: '亮点 05 · 零门槛', title: '07 · 三种启程方式 × 坐姿小空间友好', desc: '3 分钟快速体验、三站速览与 24 关完整主线，免房间扫描坐着畅玩' },
    { src: './assets/img/feat-06-ending-ticket.webp', cat: 'feature', catLabel: '亮点 06 · 情感收官', title: '08 · 隐藏结局「今年一起回家」× 纪念票', desc: '玄关两双拖鞋与热汤原画、手写署名编号纪念票与跨年时间胶囊' },
    { src: './assets/img/feat-capsule.webp', cat: 'feature', catLabel: '特性详解', title: '黄铜钟时间回溯 × 圣诞时间胶囊', desc: '封存今年平安夜的心愿寄语，次年 12 月 25 日由杜松亲手递交拆封' },
    { src: './assets/img/char-overview.webp', cat: 'character', catLabel: '角色图鉴', title: '09 · 杜松与跨越 28 年的四时光影', desc: '狐狸车长杜松、1998/2008/2026 小满与父亲守灯人五人设定集' },
    { src: './assets/img/char-juniper.webp', cat: 'character', catLabel: '角色档案 01', title: '绒布狐狸列车长 · 杜松 Juniper', desc: '无文字三维方位引导、时间胶囊守信人与 1998 平安夜合影见证者' },
    { src: './assets/img/char-family.webp', cat: 'character', catLabel: '角色档案 02', title: '小满与爸爸 · 跨越二十八年的守候', desc: '从七岁窗边留灯的女孩，到三十五岁把灯送回家的 1225 次新任司机' },
    { src: './assets/img/world-chapters.webp', cat: 'character', catLabel: '世界观', title: '一趟开回 1998 平安夜的列车', desc: '留灯巷、风铃桥、北星台与隐藏终章「开门的人」完整路线图' },
    { src: './assets/img/tech-spec.webp', cat: 'poster', catLabel: '技术规格', title: '10 · PICO 真机实测 90 FPS 与原生规格', desc: '零第三方游戏引擎，Kotlin + Compose + ECS 原生架构与性能实测' }
  ];

  const CHAR_VIEWS = {
    overview: { src: './assets/img/char-overview.webp', title: '杜松与跨越 28 年的四时光影', desc: '全员五人角色设定档案' },
    juniper: { src: './assets/img/char-juniper.webp', title: '角色档案 01 · 绒布狐狸列车长杜松', desc: '1225 次北窗邮车迎宾车长与时间胶囊守信人' },
    family: { src: './assets/img/char-family.webp', title: '角色档案 02 · 小满与爸爸', desc: '七岁留灯、十七岁听铃、三十五岁接过星盘重逢' }
  };

  const PET_REPLIES = {
    head: {
      text: '「车厢里有点冷的话，可以先看看窗外的极光——需要线索提示时轻触我的头顶就好。」',
      meta: '动作反馈：杜松轻点列车长帽、歪头眨眼，并给出当前关卡的温和提示。'
    },
    earL: {
      text: '「左耳轻轻抖了一下——嗯？你也听见远处风铃桥的雪声了吗？」',
      meta: '动作反馈：左耳灵动弹动并伴随轻脆铜铃音效（尊重柔光舒适模式）。'
    },
    earR: {
      text: '「右边耳朵最怕痒啦……不过如果是旅人你的话，多摸两下也没关系。」',
      meta: '动作反馈：右耳侧倾晃动，眼神温柔回望玩家方位。'
    },
    tail: {
      text: '「蓬松尾巴摇起来的时候，就说明列车快要开进极光山谷和星光冰湖咯！」',
      meta: '动作反馈：毛绒狐狸尾欢快摆动，陪伴旅程中还会打瞌睡、伸懒腰与眺望窗外。'
    },
    xmas: {
      text: '「今年没有需要你送的信。这一封，是寄给你的。辛苦了一整年，今晚就好好休息吧。圣诞快乐。——杜松」',
      meta: 'v4.2.0 彩蛋：设备本地日期为 12 月 25 日时触发戴圣诞帽的杜松与专属礼物盒，拆封后永久收进手账重读。'
    }
  };

  const TRACKS = [
    { num: '01', title: 'The Last Christmas Train', cn: '圣诞末班车（主题曲）', desc: '标题画面、主菜单及贯穿全篇的主题旋律 · 低·高·中暗号曲', src: './assets/audio/01-christmas-last-train.mp3', cover: './assets/img/album-01.webp' },
    { num: '02', title: 'Midnight Mail', cn: '午夜北窗邮车', desc: '列车车厢探索主配乐，自然无缝循环', src: './assets/audio/02-midnight-mail.mp3', cover: './assets/img/cover-square.webp' },
    { num: '03', title: 'Leave a Light', cn: '留灯巷 · 1998', desc: '第一章 1998 年留灯巷暖灯雪夜配乐', src: './assets/audio/03-leave-a-light.mp3', cover: './assets/img/album-03.webp' },
    { num: '04', title: 'Knock Three Times', cn: '三声敲门暗号 · 2008', desc: '第二章 2008 年风铃桥与三声敲门暗号', src: './assets/audio/04-knock-three-times.mp3', cover: './assets/img/album-default.webp' },
    { num: '05', title: 'North Star', cn: '北星台 · 2026', desc: '第三章 2026 年北星台极光星盘配乐', src: './assets/audio/05-north-star.mp3', cover: './assets/img/album-05.webp' },
    { num: '06', title: '12:00 AM', cn: '午夜零点 · 极光穿越', desc: '午夜列车、星桥极光穿越及全篇高潮演出', src: './assets/audio/06-12-00-am.mp3', cover: './assets/img/album-01.webp' },
    { num: '07', title: 'The Last Letter', cn: '最后一封信', desc: '结局 A「寄往从前的我」温情尾声', src: './assets/audio/07-the-last-letter.mp3', cover: './assets/img/album-03.webp' },
    { num: '08', title: 'Stay Until Snowfall', cn: '静静看雪 · 陪伴旅程', desc: '结局 B「留在车上看雪」与通关后陪伴旅程配乐', src: './assets/audio/08-stay-until-snowfall.mp3', cover: './assets/img/album-05.webp' },
    { num: '09', title: 'Railway Ambience', cn: '雪夜铁轨空间环境音', desc: '全程独立的列车行进、雪风与壁炉空间声床', src: './assets/audio/09-railway-ambience.mp3', cover: './assets/img/album-default.webp' },
    { num: '10', title: 'Christmas Bell Motif', cn: '圣诞风铃五音主题', desc: '贯穿谜题、剧情过渡与最终重逢呼应的五音主旋律', src: './assets/audio/10-christmas-bell-motif.mp3', cover: './assets/img/cover-square.webp' }
  ];

  const TICKET_PLATES = {
    reunion: { src: './assets/img/ticket-reunion.jpg', defaultWish: '迟到了二十八年，终于到家了。' },
    goldpass: { src: './assets/img/ticket-goldpass.jpg', defaultWish: '三封回信，一盏为你留的灯。' },
    pastpass: { src: './assets/img/ticket-pastpass.jpg', defaultWish: '小满，窗边那盏灯，爸爸看见了。' },
    futurepass: { src: './assets/img/ticket-futurepass.jpg', defaultWish: '下一站，换我去站台接你。' }
  };

  /* ============================================================
     2. SNOWFALL & GOLDEN EMBERS CANVAS
     ============================================================ */
  function initSnow() {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let w = 0, h = 0, flakes = [];
    let snowEnabled = true;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(72, Math.max(28, Math.floor(w / 22)));
      flakes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.1 + Math.random() * 2.4,
        vy: 0.35 + Math.random() * 0.75,
        vx: -0.25 + Math.random() * 0.5,
        a: 0.25 + Math.random() * 0.55,
        gold: i % 7 === 0,
        phase: Math.random() * Math.PI * 2
      }));
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    function tick() {
      if (snowEnabled && !document.hidden) {
        ctx.clearRect(0, 0, w, h);
        for (const f of flakes) {
          f.phase += 0.012;
          f.x += f.vx + Math.sin(f.phase) * 0.28;
          f.y += f.vy;
          if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
          if (f.x < -8) f.x = w + 8;
          if (f.x > w + 8) f.x = -8;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = f.gold
            ? `rgba(255, 226, 156, ${f.a})`
            : `rgba(235, 244, 255, ${f.a * 0.85})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    const toggleBtn = document.getElementById('snow-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        snowEnabled = !snowEnabled;
        document.body.classList.toggle('snow-off', !snowEnabled);
        toggleBtn.textContent = snowEnabled ? '❄ 飘雪' : '❄ 已关';
      });
    }
  }

  /* ============================================================
     3. NAVBAR & MOBILE MENU
     ============================================================ */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });

    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
      });
      links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => links.classList.remove('open'));
      });
    }
  }

  /* ============================================================
     4. LIGHTBOX MODAL
     ============================================================ */
  let lightboxList = GALLERY_ITEMS;
  let lightboxIdx = 0;

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-caption');

  function openLightbox(items, idx) {
    lightboxList = items;
    lightboxIdx = (idx + items.length) % items.length;
    renderLightbox();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderLightbox() {
    const item = lightboxList[lightboxIdx];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCap.innerHTML = `${item.title} (${lightboxIdx + 1} / ${lightboxList.length})<span>${item.desc || ''}</span>`;
  }

  function initLightbox() {
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-prev').addEventListener('click', () => {
      lightboxIdx = (lightboxIdx - 1 + lightboxList.length) % lightboxList.length;
      renderLightbox();
    });
    document.getElementById('lb-next').addEventListener('click', () => {
      lightboxIdx = (lightboxIdx + 1) % lightboxList.length;
      renderLightbox();
    });
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        lightboxIdx = (lightboxIdx - 1 + lightboxList.length) % lightboxList.length;
        renderLightbox();
      }
      if (e.key === 'ArrowRight') {
        lightboxIdx = (lightboxIdx + 1) % lightboxList.length;
        renderLightbox();
      }
    });

    // Spec image cards & Hero cover
    document.querySelectorAll('[data-lb-src]').forEach(el => {
      el.addEventListener('click', () => {
        openLightbox([{
          src: el.getAttribute('data-lb-src'),
          title: el.getAttribute('data-lb-title') || '',
          desc: el.getAttribute('data-lb-desc') || ''
        }], 0);
      });
    });
  }

  /* ============================================================
     5. DUAL TRAILER CINEMA & OST MUTUAL EXCLUSION
     ============================================================ */
  const videoEl = document.getElementById('main-video');
  const audioEl = document.getElementById('ost-audio');

  function initCinema() {
    const tabs = document.querySelectorAll('[data-video]');
    const tagEl = document.getElementById('vid-tag');
    const titleEl = document.getElementById('vid-title');
    const descEl = document.getElementById('vid-desc');
    const hiEl = document.getElementById('vid-highlights');
    const quoteEl = document.getElementById('vid-quote');

    function selectVideo(key, autoplay = false) {
      const v = VIDEOS[key];
      if (!v) return;
      tabs.forEach(t => t.classList.toggle('active', t.dataset.video === key));
      videoEl.pause();
      videoEl.poster = v.poster;
      videoEl.src = v.src;
      videoEl.load();
      tagEl.textContent = v.tag;
      titleEl.textContent = v.title;
      descEl.textContent = v.desc;
      hiEl.innerHTML = v.highlights.map(item => `<li>${item}</li>`).join('');
      quoteEl.textContent = v.quote;
      if (autoplay) {
        audioEl.pause();
        videoEl.play().catch(() => {});
      }
    }

    tabs.forEach(btn => {
      btn.addEventListener('click', () => selectVideo(btn.dataset.video, true));
    });

    videoEl.addEventListener('play', () => {
      if (!audioEl.paused) audioEl.pause();
    });

    const heroPlay = document.getElementById('hero-play-btn');
    const heroCover = document.getElementById('hero-cover-img');
    if (heroPlay) {
      heroPlay.addEventListener('click', () => {
        document.getElementById('cinema').scrollIntoView({ behavior: 'smooth' });
        selectVideo('gameplay', true);
      });
    }
    if (heroCover) {
      heroCover.addEventListener('click', () => {
        openLightbox([{ src: './assets/img/cover-square.webp', title: '《圣诞末班车》定制绘本主封面', desc: '拱形木窗、极光满月、星桥列车与提灯狐狸车长杜松' }], 0);
      });
    }
  }

  /* ============================================================
     6. BRASS CLOCK ERA TIMELINE
     ============================================================ */
  function initJourney() {
    const btns = document.querySelectorAll('[data-era]');
    const imgEl = document.getElementById('era-img');
    const badgeEl = document.getElementById('era-badge');
    const titleEl = document.getElementById('era-title');
    const descEl = document.getElementById('era-desc');
    const tagsEl = document.getElementById('era-tags');
    let currentEra = '1998';

    function renderEra(key) {
      const e = ERAS[key];
      if (!e) return;
      currentEra = key;
      btns.forEach(b => b.classList.toggle('active', b.dataset.era === key));
      imgEl.src = e.img;
      imgEl.alt = e.title;
      badgeEl.textContent = e.badge;
      titleEl.textContent = e.title;
      descEl.textContent = e.desc;
      tagsEl.innerHTML = e.tags.map(t => `<span class="mini-tag">${t}</span>`).join('');
    }

    btns.forEach(b => b.addEventListener('click', () => renderEra(b.dataset.era)));

    document.getElementById('era-media-wrap').addEventListener('click', () => {
      const e = ERAS[currentEra];
      openLightbox([{ src: e.img, title: e.title, desc: e.badge }], 0);
    });
  }

  /* ============================================================
     7. FILTERABLE 4.2.0 GALLERY
     ============================================================ */
  function initGallery() {
    const grid = document.getElementById('gallery-grid');
    const filters = document.querySelectorAll('[data-filter]');

    function render(filter) {
      const items = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(x => x.cat === filter);
      grid.innerHTML = items.map((item, idx) => `
        <article class="gallery-card" data-gidx="${idx}">
          <div class="gallery-thumb">
            <img src="${item.src}" alt="${item.title}" loading="lazy" />
          </div>
          <div class="gallery-meta">
            <div class="gallery-cat">${item.catLabel}</div>
            <h3 class="gallery-title">${item.title}</h3>
            <p class="gallery-desc">${item.desc}</p>
          </div>
        </article>
      `).join('');

      grid.querySelectorAll('.gallery-card').forEach(card => {
        card.addEventListener('click', () => {
          openLightbox(items, Number(card.dataset.gidx));
        });
      });
    }

    filters.forEach(btn => {
      btn.addEventListener('click', () => {
        filters.forEach(f => f.classList.toggle('active', f === btn));
        render(btn.dataset.filter);
      });
    });

    render('all');
  }

  /* ============================================================
     8. CHARACTERS & JUNIPER PETTING EASTER EGG
     ============================================================ */
  function initCharacters() {
    const tabs = document.querySelectorAll('[data-char]');
    const imgEl = document.getElementById('char-img');
    let curChar = 'overview';

    tabs.forEach(t => {
      t.addEventListener('click', () => {
        curChar = t.dataset.char;
        tabs.forEach(b => b.classList.toggle('active', b === t));
        imgEl.src = CHAR_VIEWS[curChar].src;
        imgEl.alt = CHAR_VIEWS[curChar].title;
      });
    });

    document.getElementById('char-visual').addEventListener('click', () => {
      const c = CHAR_VIEWS[curChar];
      openLightbox([{ src: c.src, title: c.title, desc: c.desc }], 0);
    });

    const petBtns = document.querySelectorAll('[data-pet]');
    const replyEl = document.getElementById('juniper-reply');
    petBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const r = PET_REPLIES[btn.dataset.pet];
        if (!r) return;
        petBtns.forEach(b => b.classList.toggle('active', b === btn));
        replyEl.innerHTML = `<span>${r.text}</span><small>${r.meta}</small>`;
      });
    });
  }

  /* ============================================================
     9. VINYL RECORD PLAYER (10 OST TRACKS) & 3-CHIME BELL SYNTH
     ============================================================ */
  function initOST() {
    const listEl = document.getElementById('track-list');
    const discEl = document.getElementById('vinyl-disc');
    const armEl = document.getElementById('tonearm');
    const eqEl = document.getElementById('eq-bars');
    const coverEl = document.getElementById('vinyl-cover');
    const titleEl = document.getElementById('ost-title');
    const descEl = document.getElementById('ost-desc');
    const curEl = document.getElementById('ost-cur');
    const durEl = document.getElementById('ost-dur');
    const seekEl = document.getElementById('ost-seek');
    const playBtn = document.getElementById('ost-play');
    const navBgmBtn = document.getElementById('nav-bgm-btn');
    const navBgmIcon = document.getElementById('nav-bgm-icon');
    const navBgmText = document.getElementById('nav-bgm-text');

    let currentIdx = 0;
    let loaded = false;

    function fmtTime(sec) {
      if (!isFinite(sec) || sec < 0) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    function renderTrackList() {
      listEl.innerHTML = TRACKS.map((t, i) => `
        <button class="track-item ${i === currentIdx ? 'active' : ''}" type="button" data-tidx="${i}">
          <span class="track-num">${t.num}</span>
          <span>
            <span class="track-name">${t.title} · ${t.cn}</span>
            <span class="track-note">${t.desc}</span>
          </span>
          <span class="track-badge">${i === currentIdx && !audioEl.paused ? '♫ 播放中' : '▶'}</span>
        </button>
      `).join('');

      listEl.querySelectorAll('.track-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.tidx);
          if (idx === currentIdx && loaded) {
            togglePlay();
          } else {
            loadTrack(idx, true);
          }
        });
      });
    }

    function syncPlayUI() {
      const playing = !audioEl.paused;
      discEl.classList.toggle('spinning', playing);
      armEl.classList.toggle('engaged', playing);
      eqEl.classList.toggle('active', playing);
      playBtn.textContent = playing ? '⏸' : '▶';
      navBgmBtn.classList.toggle('playing', playing);
      navBgmIcon.textContent = playing ? '♫' : '♪';
      navBgmText.textContent = playing ? `${TRACKS[currentIdx].num} 播放中` : '主题曲';
      renderTrackList();
    }

    function loadTrack(idx, autoplay) {
      currentIdx = (idx + TRACKS.length) % TRACKS.length;
      const t = TRACKS[currentIdx];
      coverEl.src = t.cover;
      titleEl.textContent = `${t.num} ${t.title}`;
      descEl.textContent = `${t.cn} — ${t.desc}`;
      audioEl.src = t.src;
      audioEl.load();
      loaded = true;
      seekEl.value = 0;
      curEl.textContent = '0:00';
      durEl.textContent = '0:00';
      if (autoplay) {
        if (!videoEl.paused) videoEl.pause();
        audioEl.play().catch(() => {});
      }
      syncPlayUI();
    }

    function togglePlay() {
      if (!loaded) {
        loadTrack(currentIdx, true);
        return;
      }
      if (audioEl.paused) {
        if (!videoEl.paused) videoEl.pause();
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    }

    playBtn.addEventListener('click', togglePlay);
    navBgmBtn.addEventListener('click', togglePlay);
    document.getElementById('ost-prev').addEventListener('click', () => loadTrack(currentIdx - 1, true));
    document.getElementById('ost-next').addEventListener('click', () => loadTrack(currentIdx + 1, true));

    audioEl.addEventListener('play', syncPlayUI);
    audioEl.addEventListener('pause', syncPlayUI);
    audioEl.addEventListener('ended', () => loadTrack(currentIdx + 1, true));
    audioEl.addEventListener('loadedmetadata', () => {
      durEl.textContent = fmtTime(audioEl.duration);
    });
    audioEl.addEventListener('timeupdate', () => {
      if (!audioEl.duration) return;
      curEl.textContent = fmtTime(audioEl.currentTime);
      seekEl.value = String((audioEl.currentTime / audioEl.duration) * 100);
    });

    seekEl.addEventListener('input', () => {
      if (audioEl.duration) {
        audioEl.currentTime = (Number(seekEl.value) / 100) * audioEl.duration;
      }
    });

    renderTrackList();

    // 3-Chime Brass Bell Motif Synth (低 -> 高 -> 中 = C5 -> G5 -> E5)
    let actx = null;
    const freqMap = { low: 523.25, mid: 659.25, high: 783.99 };
    const seq = [];
    const chimeStatus = document.getElementById('chime-status');

    function playBell(kind) {
      try {
        if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
        const now = actx.currentTime;
        const base = freqMap[kind] || 523.25;
        // Warm brass bell partials
        [1, 2.02, 2.98].forEach((mult, i) => {
          const osc = actx.createOscillator();
          const gain = actx.createGain();
          osc.type = i === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(base * mult, now);
          const amp = i === 0 ? 0.22 : (i === 1 ? 0.08 : 0.035);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(amp, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + (i === 0 ? 1.35 : 0.65));
          osc.connect(gain);
          gain.connect(actx.destination);
          osc.start(now);
          osc.stop(now + 1.4);
        });
      } catch (_) {}
    }

    const labelMap = { low: '低', mid: '中', high: '高' };
    document.querySelectorAll('[data-bell]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.bell;
        playBell(k);
        btn.classList.add('ringing');
        setTimeout(() => btn.classList.remove('ringing'), 200);
        seq.push(k);
        if (seq.length > 3) seq.shift();
        const shown = seq.map(s => labelMap[s]).join(' · ');
        if (seq.length === 3 && seq[0] === 'low' && seq[1] === 'high' && seq[2] === 'mid') {
          chimeStatus.innerHTML = '✦ <strong>暗号吻合（低 · 高 · 中）！</strong>正是爸爸回家的声音——正在为你点亮 01《圣诞末班车》黑胶！';
          chimeStatus.style.color = '#fff0cf';
          loadTrack(0, true);
        } else {
          chimeStatus.textContent = `当前敲响：${shown}（暗号提示：低 · 高 · 中）`;
          chimeStatus.style.color = '';
        }
      });
    });
  }

  /* ============================================================
     10. COMMEMORATIVE TICKET STUDIO (EXACT Arrival.kt COORDINATES)
     ============================================================ */
  function initTicketStudio() {
    const canvas = document.getElementById('ticket-canvas');
    const ctx = canvas.getContext('2d');
    const wishInput = document.getElementById('ticket-wish');
    const wishCount = document.getElementById('wish-count');
    const sigInput = document.getElementById('ticket-sig');
    const serialInput = document.getElementById('ticket-serial');
    const styleBtns = document.querySelectorAll('[data-ticket]');

    let curKey = 'reunion';
    const plateCache = {};

    function drawTicket() {
      const img = plateCache[curKey];
      if (!img || !img.complete) return;

      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, 0, 0, W, H);

      const wish = (wishInput.value || '').trim() || TICKET_PLATES[curKey].defaultWish;
      const sig = (sigInput.value || '').trim() || '北窗车站';
      const serial = (serialInput.value || '').trim() || '20261225-1225';

      // Exact Arrival.kt layout: caption centered at (653, 446), maxWidth 1040, #FFF0CF
      const scaleX = W / 1664;
      const scaleY = H / 656;
      const cx = 653 * scaleX;
      const cy = 446 * scaleY;
      const maxW = 1040 * scaleX;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      let fontSize = 56 * scaleY;
      const serifStack = '"Songti SC", "STSong", "Noto Serif SC", "Microsoft YaHei", serif';
      ctx.font = `700 ${fontSize}px ${serifStack}`;
      const measured = ctx.measureText(wish).width;
      if (measured > maxW) {
        fontSize = fontSize * (maxW / measured);
        ctx.font = `700 ${fontSize}px ${serifStack}`;
      }

      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 3;
      ctx.fillStyle = '#fff0cf';
      ctx.fillText(wish, cx, cy);

      // Exact Arrival.kt serial line centered at (653, 568), #FFD08B
      const creditLine = `${sig}     /     No. ${serial}`;
      let sSize = 34 * scaleY;
      ctx.font = `600 ${sSize}px ${serifStack}`;
      const sMeasured = ctx.measureText(creditLine).width;
      const sMaxW = 940 * scaleX;
      if (sMeasured > sMaxW) {
        sSize = sSize * (sMaxW / sMeasured);
        ctx.font = `600 ${sSize}px ${serifStack}`;
      }
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = '#ffd08b';
      ctx.fillText(creditLine, cx, 568 * scaleY);
      ctx.shadowColor = 'transparent';
    }

    function loadPlate(key) {
      curKey = key;
      if (!plateCache[key]) {
        const img = new Image();
        img.onload = () => {
          if (img.naturalWidth && img.naturalHeight) {
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
          }
          drawTicket();
        };
        img.src = TICKET_PLATES[key].src;
        plateCache[key] = img;
      } else if (plateCache[key].complete) {
        drawTicket();
      }
    }

    styleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.ticket;
        styleBtns.forEach(b => b.classList.toggle('active', b === btn));
        // If current wish is one of the defaults, switch cleanly to the new plate's default
        const defaults = Object.values(TICKET_PLATES).map(p => p.defaultWish);
        if (!wishInput.value.trim() || defaults.includes(wishInput.value.trim())) {
          wishInput.value = TICKET_PLATES[key].defaultWish;
          wishCount.textContent = `${wishInput.value.length} / 24`;
        }
        loadPlate(key);
      });
    });

    wishInput.addEventListener('input', () => {
      wishCount.textContent = `${wishInput.value.length} / 24`;
      drawTicket();
    });
    sigInput.addEventListener('input', drawTicket);
    serialInput.addEventListener('input', drawTicket);

    document.querySelectorAll('.wish-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        wishInput.value = chip.textContent.trim();
        wishCount.textContent = `${wishInput.value.length} / 24`;
        drawTicket();
      });
    });

    document.getElementById('serial-rand').addEventListener('click', () => {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      serialInput.value = `20261225-${code}`;
      drawTicket();
    });

    document.getElementById('ticket-download').addEventListener('click', () => {
      drawTicket();
      const link = document.createElement('a');
      const serial = (serialInput.value || '1225').replace(/[^A-Za-z0-9_-]/g, '');
      link.download = `ChristmasLastTrain-${curKey}-${serial}.png`;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });

    wishCount.textContent = `${wishInput.value.length} / 24`;
    loadPlate('reunion');
  }

  /* ============================================================
     BOOT
     ============================================================ */
  initSnow();
  initNavbar();
  initLightbox();
  initCinema();
  initJourney();
  initGallery();
  initCharacters();
  initOST();
  initTicketStudio();
})();
