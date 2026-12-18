(() => {
  'use strict';
  const root = document.getElementById('cast');
  if (!root) return;
  const find = s => root.querySelector(s);
  const members = {
    juniper: {
      name: '杜松', en: 'Juniper', stop: '1225 次北窗邮车', post: '狐狸车长', bg: '00',
      story: '小满的爸爸替它缝了顶一模一样的车长帽。它第一次值夜班，在留灯巷三楼的窗台上。',
      lines: ['有些车会晚点，但灯会一直留着。', '你坐邮差的位子，我管钟。']
    },
    lantern: {
      name: '小满', en: 'Xiaoman', stop: '1998 留灯巷', post: '七岁', bg: '01',
      story: '高架桥上看下来，整条巷子只有铅笔那么长。她从新围巾上剪下一截毛线，想把灯系在窗钩上。',
      lines: ['他怎么知道哪一扇窗是我？', '妈妈会不会一眼就看出来？']
    },
    chime: {
      name: '小满', en: 'Xiaoman', stop: '2008 风铃桥', post: '十七岁', bg: '02',
      story: '宿舍熄了灯，桥头响了三声铃。她从枕头底下摸出一支旧手电，把两节电池互相磕了磕。',
      lines: ['我不敢开窗——万一只是风呢？', '爸爸，再敲最后一段吧。']
    },
    star: {
      name: '小满', en: 'Xiaoman', stop: '2026 北星台', post: '三十五岁', bg: '03',
      story: '第一次开末班车，爸爸留下的帽子有点大。她伸手摸了摸帽檐，里面垫着半张车票。',
      lines: ['我第一次坐到你坐过的地方。', '帮我把它们拼起来，好吗？']
    },
    father: {
      name: '爸爸', en: 'Father', stop: '北窗邮路', post: '末班车司机', bg: '02',
      story: '他知道从车站跑到宿舍要十二分钟，也记得女儿爱吃炒得脆一点的栗子。风雪里，他把栗子裹了两层报纸。',
      lines: ['你站中间，我就不会认错。', '还热着，趁没凉。']
    }
  };
  const actor = find('.cast-actor');
  const roster = [...root.querySelectorAll('[data-person]')];
  const quote = find('.cast-line');
  let request = 0;
  let current = 'juniper';
  let alternative = false;
  const profileBox = find('.cast-profile');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  let inFrame = false;
  let live = false;
  let fades = [];
  function cancelFades() {
    fades.forEach(animation => animation.cancel());
    fades = [];
  }
  function updateMotion() {
    const mode = document.documentElement.dataset.motion;
    live = inFrame && !document.hidden && (mode === 'on' || (!mode && !motionPreference.matches));
    root.toggleAttribute('data-cast-live', live);
    if (!live) {
      cancelFades();
      root.querySelectorAll('.cast-previous').forEach(el => el.remove());
      root.querySelectorAll('.cast-refresh').forEach(el => el.classList.remove('cast-refresh'));
    }
  }
  new IntersectionObserver(([entry]) => {
    inFrame = entry.isIntersecting;
    updateMotion();
  }).observe(root);
  document.addEventListener('visibilitychange', updateMotion);
  document.addEventListener('nw-motion', updateMotion);
  motionPreference.addEventListener('change', updateMotion);
  new MutationObserver(updateMotion).observe(document.documentElement, {attributes: true, attributeFilter: ['data-motion']});

  function replaceArt(selector, image) {
    const old = root.querySelectorAll(selector);
    const last = old[old.length - 1];
    old.forEach(el => { if (el !== last) el.remove(); });
    image.className = last.className;
    if (!live) { last.replaceWith(image); return; }
    last.classList.add('cast-previous');
    last.after(image);
    setTimeout(() => last.remove(), 760);
  }
  function fadeOut(samePerson) {
    const targets = samePerson ? [quote] : [quote, profileBox];
    fades = targets.map(el => el.animate([
      {opacity: 1, transform: 'translateY(0)'},
      {opacity: 0, transform: 'translateY(-5px)'}
    ], {duration: 125, easing: 'ease-in', fill: 'forwards'}));
    return Promise.allSettled(fades.map(animation => animation.finished));
  }
  function load(file) {
    const image = new Image();
    image.alt = '';
    image.src = 'assets/cast/' + file + '.webp';
    return image.decode().then(() => image);
  }
  function refresh(el) {
    if (!live) return;
    el.classList.remove('cast-refresh');
    void el.offsetWidth;
    el.classList.add('cast-refresh');
  }
  async function select(id) {
    const seq = ++request;
    cancelFades();
    const samePerson = current === id;
    const smile = samePerson && !alternative;
    const profile = members[id];
    const sameStation = members[current].bg === profile.bg;
    const [portrait, scenery] = await Promise.all([
      load(id + (smile ? '-smile' : '')),
      sameStation ? null : load('bg' + profile.bg)
    ]).catch(() => []);
    if (seq !== request || !portrait) return;
    if (live && quote.animate) await fadeOut(samePerson);
    if (seq !== request) return;
    cancelFades();
    root.dataset.castSwap = samePerson ? 'expression' : 'person';
    current = id;
    alternative = smile;
    root.dataset.castId = id;
    roster.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.person === id)));
    if (scenery) replaceArt('.cast-landscape', scenery);
    replaceArt('.cast-portrait', portrait);
    if (!samePerson) {
      find('.cast-name h3').textContent = profile.name;
      find('.cast-name span').textContent = profile.en;
      find('.cast-post').replaceChildren(profile.stop, document.createElement('span'), profile.post);
      find('.cast-story').textContent = profile.story;
      actor.setAttribute('aria-label', '轻触' + profile.name + '，切换神态和台词');
      refresh(profileBox);
    }
    quote.textContent = profile.lines[Number(smile)];
    refresh(quote);
    refresh(actor);
  }
  actor.addEventListener('click', () => select(current));
  roster.forEach((button, index) => {
    button.addEventListener('click', () => select(button.dataset.person));
    button.addEventListener('keydown', event => {
      const delta = {ArrowLeft: -1, ArrowRight: 1}[event.key];
      if (!delta) return;
      event.preventDefault();
      const next = roster[(index + delta + roster.length) % roster.length];
      next.focus({ preventScroll: true });
      select(next.dataset.person);
    });
  });
})();
