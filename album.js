(async () => {
"use strict";
const content = {"recipient":"","sender":"","anniversary":"","pageTitle":"偏爱是你 · 专属回忆相册","brand":"写给你","headerTitle":"我的唯一女主角","hero":{"kicker":"把所有心动，都留给你","left":"偏爱","right":"是你"},"story":{"kicker":"慢慢翻开，属于我们的故事","title":"每一帧，都是你"},"gallery":{"kicker":"把平凡的日子，收藏成浪漫","title":"我们的回忆"},"sideLeft":"每一帧，都是心动","sideRight":"而你，是唯一主角","dedication":"想把往后的每一个明天，都写成我们。","portrait":{"image":"./photos/hero.webp","alt":"她的专属人像","label":"你的女主角","position":"50% 50%","scale":1},"photos":[{"image":"./photos/01.webp","title":"初见时的你","caption":"【写一句第一次见到她的心情】","date":"","position":"50% 40%","brief":"正面微笑","file":""},{"image":"./photos/02.webp","title":"你的笑容","caption":"【写一句想对她说的话】","date":"","position":"50% 40%","brief":"自然大笑","file":""},{"image":"./photos/03.webp","title":"温柔的侧脸","caption":"【记录这个瞬间的故事】","date":"","position":"50% 40%","brief":"侧脸半身","file":""},{"image":"./photos/04.webp","title":"回头的瞬间","caption":"【记录她回头看你的那一刻】","date":"","position":"50% 40%","brief":"回眸照片","file":""},{"image":"./photos/05.webp","title":"阳光偏爱你","caption":"【写下那天的天气和心情】","date":"","position":"50% 40%","brief":"阳光全身","file":""},{"image":"./photos/06.webp","title":"日常也浪漫","caption":"【写下一个普通却珍贵的日常】","date":"","position":"50% 40%","brief":"日常半身","file":""},{"image":"./photos/07.webp","title":"花与喜欢的你","caption":"【记录送花的理由】","date":"","position":"50% 40%","brief":"手捧花束","file":""},{"image":"./photos/08.webp","title":"午后的约会","caption":"【记录一次咖啡店约会】","date":"","position":"50% 40%","brief":"咖啡店窗边","file":""},{"image":"./photos/09.webp","title":"一起走过的街","caption":"【填写街道或城市的名字】","date":"","position":"50% 40%","brief":"城市街头","file":""},{"image":"./photos/10.webp","title":"风里的你","caption":"【写下那次散步的回忆】","date":"","position":"50% 40%","brief":"户外散步","file":""},{"image":"./photos/11.webp","title":"晚风与灯光","caption":"【记录一个难忘的夜晚】","date":"","position":"50% 40%","brief":"城市夜景","file":""},{"image":"./photos/12.webp","title":"最喜欢的合照","caption":"【写一句关于我们的告白】","date":"","position":"50% 45%","brief":"双人合照","file":""},{"image":"./photos/13.webp","title":"海边的夏天","caption":"【填写旅行的地点与故事】","date":"","position":"50% 40%","brief":"海边旅行","file":""},{"image":"./photos/14.webp","title":"今天也要快乐","caption":"【写下生日或纪念日祝福】","date":"","position":"50% 40%","brief":"生日庆祝","file":""},{"image":"./photos/15.webp","title":"认真喜欢的事","caption":"【记录她的一个小爱好】","date":"","position":"50% 40%","brief":"兴趣爱好","file":""},{"image":"./photos/16.webp","title":"镜头外的可爱","caption":"【记录一个没有准备的瞬间】","date":"","position":"50% 40%","brief":"自然抓拍","file":""},{"image":"./photos/17.webp","title":"秋天写给你的信","caption":"【记录一个有季节感的回忆】","date":"","position":"50% 40%","brief":"秋日外景","file":""},{"image":"./photos/18.webp","title":"冬天也很温暖","caption":"【记录一次冬日约会】","date":"","position":"50% 40%","brief":"冬日围巾","file":""},{"image":"./photos/19.webp","title":"春天的心事","caption":"【记录一起看花的日子】","date":"","position":"50% 40%","brief":"春日花园","file":""},{"image":"./photos/20.webp","title":"和你去远方","caption":"【填写第二个旅行故事】","date":"","position":"50% 45%","brief":"旅行合照","file":""},{"image":"./photos/21.webp","title":"靠近一点点","caption":"【写一句只有你们懂的话】","date":"","position":"50% 45%","brief":"双人靠肩","file":""},{"image":"./photos/22.webp","title":"我们的纪念日","caption":"【写下纪念日的心愿】","date":"","position":"50% 45%","brief":"纪念日合照","file":""},{"image":"./photos/23.webp","title":"故事发生的地方","caption":"【填写对你们有意义的地点】","date":"","position":"50% 50%","brief":"回忆中的地点","file":""},{"image":"./photos/24.webp","title":"爱藏在细节里","caption":"【记录牵手、礼物或手写信的故事】","date":"","position":"50% 50%","brief":"牵手或纪念物","file":""}]};
const $ = (selector) => document.querySelector(selector);
const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, value) => { const t = clamp((value - a) / (b - a)); return t * t * (3 - 2 * t); };
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const imagePath = (path) => path ? new URL(path, document.baseURI).href : '';
const configuredPhotos = Array.isArray(content.photos) ? content.photos.slice(0, 24) : [];
const works = (configuredPhotos.length ? configuredPhotos : [{}]).map((photo, index) => ({
  ...photo,
  name: photo.title || `回忆 ${String(index + 1).padStart(2, '0')}`,
  image: imagePath(photo.image || (photo.file ? `./photos/${photo.file}` : '')),
  available: false,
}));

function applyContent() {
  const name = content.recipient || '【她的名字】';
  const copy = {
    '#brandText': content.brand, '#recipientLabel': `致${name}`,
    '#headerTitle': content.headerTitle,
    '#headlineKicker': content.hero.kicker, '#heroWord': content.hero.left, '#heroYear': content.hero.right,
    '#storyKicker': content.story.kicker, '#storyTitle': content.story.title,
    '#galleryKicker': content.gallery.kicker, '#galleryTitle': content.gallery.title,
    '#sideLeft': content.sideLeft, '#sideRight': content.sideRight,
    '#portraitLabel': content.portrait.label, '#dedication': content.dedication,
    '#signature': `来自${content.sender || '【你的名字】'}`,
    '#menuHeading': `写给${name}的一封情书`,
    '#menuHero': `${content.hero.left}${content.hero.right}`,
    '#menuStory': content.story.title, '#menuGallery': content.gallery.title,
  };
  for (const [selector, text] of Object.entries(copy)) $(selector).textContent = text || '';
  document.title = content.pageTitle || `${name}的专属相册`;
  const anniversary = /^\d{4}-\d{2}-\d{2}$/.test(content.anniversary || '')
    ? content.anniversary.replace(/-/g, ' · ') : '';
  $('#anniversaryLabel').textContent = anniversary ? `我们的纪念日 · ${anniversary}` : '一份只属于你的浪漫';
  const chapterTitles = [`${content.hero.left}${content.hero.right}`, content.story.title, content.gallery.title];
  document.querySelectorAll('[data-chapter]').forEach((button, index) => {
    button.setAttribute('aria-label', `第${['一','二','三'][index]}幕：${chapterTitles[index]}`);
  });
}
applyContent();

// Positions are art-directed in a 1000 × 650 reference space.
// Depth controls both visual layering and the focus falloff.
const scattered = [
  [-338, 23, 115, -8, 1], [205, 92, 102, 13, 1],
  [345, 148, 111, 9, 1], [-174, -96, 111, 7, 0],
  [330, 22, 113, 14, 1], [-306, -32, 96, -5, 0],
  [-365, 160, 91, 16, 1], [-20, 180, 59, 6, -2],
  [-225, 194, 97, -22, 1], [-438, 88, 218, -8, 6],
  [-285, 200, 91, 6, 0], [-250, -192, 62, -7, -2],
  [279, -200, 67, 10, -2], [-135, -168, 57, 8, -2],
  [177, -156, 106, -15, 1], [-164, 139, 54, -3, -2],
  [110, -84, 67, -11, -1], [-55, 83, 60, -4, -2],
  [165, 220, 110, -10, 1], [265, 216, 105, 5, 1],
  [471, 114, 211, 10, 6], [-519, -36, 194, -14, 6],
  [485, -61, 205, 9, 5], [136, 151, 59, 7, -2],
];

const state = {
  width: innerWidth, height: innerHeight, scale: 1,
  targetProgress: 0, progress: 0, active: 1, carousel: 1,
  grid: false, gridMix: 0, menu: false, ready: false, start: 0,
  pointerX: 0, pointerY: 0, mouseX: 0, mouseY: 0,
  dragging: false, dragX: 0, dragStart: 0, dragDistance: 0,
  dialogIndex: 0, lastTime: 0, hover: -1, chapter: -1,
  scrollSpeed: 0,
};

const exhibition = $('#exhibition');
const postersContainer = $('#posters');
const headline = $('#headline');
const heroWord = $('#heroWord');
const heroYear = $('#heroYear');
const storyHeadline = $('#storyHeadline');
const galleryHeading = $('#galleryHeading');
const galleryControls = $('#galleryControls');
const scrollCue = $('#scrollCue');
const menuButton = $('#menuButton');
const menu = $('#menu');
const dialog = $('#posterDialog');
const portraitAnchor = $('#portraitAnchor');
const portraitVisual = $('#portraitVisual');
const portraitImage = $('#heroPortrait');
const portraitPlaceholder = $('#portraitPlaceholder');
const GALLERY_START = .82;
let wheelSnapTimer;

const posters = works.map((work, index) => {
  const button = document.createElement('button');
  button.className = 'poster';
  button.type = 'button';
  button.setAttribute('aria-label', `第${index + 1}张：${work.name}`);
  const image = document.createElement('img');
  image.alt = work.name;
  image.width = 1200;
  image.height = 1500;
  image.draggable = false;
  image.hidden = true;
  image.style.objectPosition = work.position || '50% 40%';
  const placeholder = document.createElement('span');
  placeholder.className = 'photo-placeholder';
  const number = document.createElement('b');
  number.textContent = String(index + 1).padStart(2, '0');
  const hint = document.createElement('span');
  hint.textContent = '照片预留';
  const brief = document.createElement('small');
  brief.textContent = work.brief || '一张珍贵的回忆';
  placeholder.append(number, hint, brief);
  const footer = document.createElement('span');
  footer.className = 'photo-footer';
  footer.textContent = work.name;
  button.append(image, placeholder, footer);
  if (work.image) {
    image.addEventListener('load', () => { work.available = true; image.hidden = false; placeholder.hidden = true; });
    image.addEventListener('error', () => { work.available = false; image.hidden = true; placeholder.hidden = false; });
    image.src = work.image;
  }
  button.addEventListener('click', () => {
    if (state.dragDistance < 8 && state.ready) showPoster(index);
  });
  button.addEventListener('pointerenter', () => { state.hover = index; });
  button.addEventListener('pointerleave', () => { if (state.hover === index) state.hover = -1; });
  postersContainer.append(button);
  return { element: button, image, hover: 0 };
});

if (content.portrait.image) {
  portraitImage.alt = content.portrait.alt || '她的专属人像';
  portraitImage.style.objectPosition = content.portrait.position || '50% 50%';
  portraitImage.addEventListener('load', () => { portraitImage.hidden = false; portraitPlaceholder.hidden = true; });
  portraitImage.addEventListener('error', () => { portraitImage.hidden = true; portraitPlaceholder.hidden = false; });
  portraitImage.src = imagePath(content.portrait.image);
}

function resize() {
  state.width = innerWidth;
  state.height = innerHeight;
  state.scale = state.width < 650
    ? Math.min(state.width / 700, state.height / 850)
    : Math.min(state.width / 1000, state.height / 650);
  readScroll();
}
function readScroll() {
  const track = $('#scrollTrack');
  state.targetProgress = clamp(scrollY / Math.max(1, track.offsetHeight - state.height));
}
function goToChapter(chapter) {
  const values = [0, .43, .9];
  scrollTo({ top: ($('#scrollTrack').offsetHeight - state.height) * values[chapter], behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}

function showPoster(index) {
  state.dialogIndex = (index + works.length) % works.length;
  const work = works[state.dialogIndex];
  const fullImage = $('#fullPoster');
  fullImage.hidden = !work.available;
  $('#dialogPlaceholder').hidden = work.available;
  if (work.available) {
    fullImage.src = work.image;
    fullImage.alt = work.name;
  } else fullImage.removeAttribute('src');
  $('#dialogSlot').textContent = `第 ${String(state.dialogIndex + 1).padStart(2, '0')} 张`;
  $('#dialogBrief').textContent = work.brief || '为一张珍贵的回忆留的位置';
  $('#posterName').textContent = work.name;
  $('#posterCredit').textContent = work.caption || '【在这里填写这张照片的故事】';
  $('#posterCounter').textContent = `第 ${state.dialogIndex + 1} 张 · 共 ${works.length} 张回忆`;
  $('#posterDate').textContent = work.date || '';
  $('#posterDate').hidden = !work.date;
  if (!dialog.open) {
    document.documentElement.classList.add('poster-is-open');
    dialog.showModal();
  }
}
function toggleMenu(open = !state.menu) {
  state.menu = open;
  menu.hidden = !open;
  menuButton.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '关闭目录' : '打开目录');
  document.body.style.overflowY = open ? 'hidden' : '';
  $('#top').inert = open;
  if (open) menu.querySelector('a').focus({ preventScroll: true });
  else menuButton.focus({ preventScroll: true });
}
function setView(view) {
  state.grid = view === 'grid';
  $('#galleryHint').innerHTML = state.grid ? '点击照片，重温这一刻' : '拖动或滚动浏览 · 点击照片放大';
  document.querySelectorAll('[data-view]').forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

document.querySelectorAll('[data-chapter]').forEach((button) => button.addEventListener('click', () => goToChapter(Number(button.dataset.chapter))));
document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
document.querySelectorAll('[data-destination]').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault(); toggleMenu(false); goToChapter(Number(link.dataset.destination));
}));
document.querySelectorAll('a[href="#top"]').forEach((link) => link.addEventListener('click', (event) => { event.preventDefault(); goToChapter(0); }));
menuButton.addEventListener('click', () => toggleMenu());
$('#enterButton').addEventListener('click', () => goToChapter(2));
scrollCue.addEventListener('click', () => goToChapter(state.progress < .22 ? 1 : 2));
$('#closeDialog').addEventListener('click', () => dialog.close());
$('#previousPoster').addEventListener('click', () => showPoster(state.dialogIndex - 1));
$('#nextPoster').addEventListener('click', () => showPoster(state.dialogIndex + 1));
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => document.documentElement.classList.remove('poster-is-open'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.menu) toggleMenu(false);
  if (state.menu && event.key === 'Tab') {
    const focusables = [menuButton, ...menu.querySelectorAll('a')];
    const current = focusables.indexOf(document.activeElement);
    event.preventDefault();
    focusables[(current + (event.shiftKey ? -1 : 1) + focusables.length) % focusables.length].focus();
  }
  if (event.key === 'ArrowRight') {
    if (dialog.open) showPoster(state.dialogIndex + 1);
    else if (state.progress > .7) state.active += 1;
  }
  if (event.key === 'ArrowLeft') {
    if (dialog.open) showPoster(state.dialogIndex - 1);
    else if (state.progress > .7) state.active -= 1;
  }
});
// Native scrolling scrubs the opening sequence. At the gallery, the same wheel
// gesture browses posters instead of stopping at the document's bottom edge.
exhibition.addEventListener('wheel', (event) => {
  if (event.ctrlKey || !state.ready || state.menu || dialog.open) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? state.height : 1;
  const delta = (Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY) * unit;
  if (!delta || state.grid || state.targetProgress < GALLERY_START) return;
  if (delta < 0 && state.active <= .02) {
    clearTimeout(wheelSnapTimer);
    state.active = 0;
    return; // Scroll up from the first poster to return to the previous chapter.
  }
  event.preventDefault();
  clearTimeout(wheelSnapTimer);
  state.active = Math.max(0, state.active + clamp(delta, -320, 320) / 125);
  wheelSnapTimer = setTimeout(() => { state.active = Math.round(state.active); }, 160);
}, { passive: false });
window.addEventListener('scroll', readScroll, { passive: true });
window.addEventListener('resize', resize);
window.addEventListener('pointermove', (event) => {
  state.mouseX = (event.clientX / state.width - .5) * 2;
  state.mouseY = (event.clientY / state.height - .5) * 2;
  if (state.dragging) {
    state.dragDistance = Math.abs(event.clientX - state.dragX);
    state.active = state.dragStart - (event.clientX - state.dragX) / (95 * state.scale);
  }
});
exhibition.addEventListener('pointerdown', (event) => {
  state.dragDistance = 0;
  if (state.progress < .7 || state.grid || event.target.closest('.stage-bottom,.chapter-indicator')) return;
  state.dragging = true;
  exhibition.classList.add('is-dragging');
  state.dragX = event.clientX;
  state.dragStart = state.active;
});
window.addEventListener('pointerup', () => {
  if (!state.dragging) return;
  state.dragging = false;
  exhibition.classList.remove('is-dragging');
  state.active = Math.max(0, Math.round(state.active));
});
window.addEventListener('pointercancel', () => { state.dragging = false; exhibition.classList.remove('is-dragging'); });

function positionFor(index, elapsed) {
  const p = state.progress;
  const [sx, sy, sw, sr, depth] = scattered[index];
  const intro = reducedMotion.matches ? 1 : smooth(.12, 1.9, elapsed);
  // Include a linear component so the first wheel notch already moves the art.
  const fan = lerp(clamp(p / .43), smooth(0, .43, p), .45);
  const gallery = smooth(.57, .82, p);
  const outerCount = Math.ceil(works.length * 2 / 3);
  const ringIndex = index < outerCount ? index : index - outerCount;
  const ringCount = index < outerCount ? outerCount : Math.max(1, works.length - outerCount);
  const ringAngle = ringIndex / ringCount * Math.PI * 2 - Math.PI / 2 + (1 - intro) * .45;
  const ringRadius = index < outerCount ? 230 : 131;
  const initial = {
    x: Math.cos(ringAngle) * ringRadius,
    y: Math.sin(ringAngle) * ringRadius,
    w: index < outerCount ? 65 : 55,
    r: Math.cos(ringAngle) * 14,
  };
  const idle = reducedMotion.matches ? 0 : Math.sin(elapsed * .48 + index * 1.4);
  const fly = Math.sin(clamp(p / .38) * Math.PI);
  const depthTravel = depth > 2 ? .38 : .12;
  let x = lerp(initial.x, sx * (1 + fly * depthTravel), intro);
  let y = lerp(initial.y, sy * (1 + fly * depthTravel), intro) + idle * 4;
  let width = lerp(initial.w, sw, intro);
  let rotate = lerp(initial.r, sr, intro);
  let yaw = 0;
  let blur = lerp(0, Math.max(0, depth - 1) * 1.5, intro);
  let opacity = 1;
  let zIndex = depth > 2 ? 5 : depth > 0 ? 4 : 1;

  // A closed, vertically standing ring of photos around the central portrait.
  const pageAngle = index / works.length * Math.PI * 2 + .13 + smooth(.2, .7, p) * Math.PI * .8;
  const fanX = Math.sin(pageAngle) * 220;
  const fanY = 55 + Math.cos(pageAngle) * 30;
  x = lerp(x, fanX, fan);
  y = lerp(y, fanY, fan);
  width = lerp(width, 178 + Math.cos(pageAngle) * 30, fan);
  rotate = lerp(rotate, Math.sin(pageAngle) * -7, fan);
  yaw = lerp(0, Math.cos(pageAngle) * 82, fan);
  blur = lerp(blur, Math.max(0, Math.cos(pageAngle)) * .7, fan);
  if (fan > .5) zIndex = Math.cos(pageAngle) > -.18 ? 4 : 1;

  let relative = index - state.carousel;
  relative = ((relative + works.length / 2) % works.length + works.length) % works.length - works.length / 2;
  const galleryAngle = relative * .32;
  const galleryX = Math.sin(galleryAngle) * 360;
  const galleryY = 36 + (1 - Math.cos(galleryAngle)) * 45;
  const galleryWidth = Math.max(65, 150 - Math.abs(relative) * 13);
  const galleryOpacity = 1 - smooth(4, 6.5, Math.abs(relative));
  x = lerp(x, galleryX, gallery);
  y = lerp(y, galleryY, gallery);
  width = lerp(width, galleryWidth, gallery);
  rotate = lerp(rotate, relative * 5, gallery);
  yaw = lerp(yaw, relative * -11, gallery);
  blur = lerp(blur, Math.max(0, Math.abs(relative) - 1.3) * .65, gallery);
  opacity = lerp(opacity, galleryOpacity, gallery);
  if (gallery > .5) zIndex = 5 + Math.max(0, 10 - Math.round(Math.abs(relative)));

  // Grid layout uses available height as well as width to keep every row on screen.
  const columns = Math.min(works.length, state.width < 650 ? 4 : works.length <= 12 ? 6 : 8);
  const rows = Math.ceil(works.length / columns);
  const availableWidth = state.width * (state.width < 650 ? .82 : .78);
  const availableHeight = state.height * .44;
  const tileW = Math.min(availableWidth / columns - 14, availableHeight / rows / 1.25 - 12);
  const gridX = (index % columns - (columns - 1) / 2) * (tileW + 14) / state.scale;
  const gridY = (Math.floor(index / columns) - (rows - 1) / 2) * (tileW * 1.25 + 12) / state.scale + state.height * (state.width < 650 ? -.035 : .015) / state.scale;
  const grid = state.gridMix * gallery;
  x = lerp(x, gridX, grid);
  y = lerp(y, gridY, grid);
  width = lerp(width, tileW / state.scale, grid);
  rotate = lerp(rotate, 0, grid);
  yaw = lerp(yaw, 0, grid);
  blur *= 1 - grid;
  opacity = lerp(opacity, 1, grid);
  if (grid > .5) zIndex = 5;

  const parallax = (1 - gallery) * intro * (depth > 2 ? 14 : depth > 0 ? 7 : 2);
  x += state.pointerX * parallax;
  y += state.pointerY * parallax * .65;
  const momentum = reducedMotion.matches ? 0 : state.scrollSpeed * (1 - gallery);
  rotate += Math.sin(index * 1.3) * momentum * 3;
  yaw += Math.cos(index * .9) * momentum * 7;
  return { x, y, width, rotate, yaw, blur, opacity, zIndex, intro };
}

function animate(now) {
  const delta = Math.min((now - state.lastTime) / 1000 || .016, .05);
  state.lastTime = now;
  const elapsed = state.ready ? (now - state.start) / 1000 : 0;
  const damp = reducedMotion.matches ? 1 : 1 - Math.exp(-delta * 8);
  const previousProgress = state.progress;
  state.progress = lerp(state.progress, state.targetProgress, damp);
  state.scrollSpeed = lerp(state.scrollSpeed, clamp((state.progress - previousProgress) / Math.max(delta, .001) * 2, -1, 1), damp);
  state.pointerX = lerp(state.pointerX, reducedMotion.matches ? 0 : state.mouseX, damp * .55);
  state.pointerY = lerp(state.pointerY, reducedMotion.matches ? 0 : state.mouseY, damp * .55);
  state.carousel = lerp(state.carousel, state.active, damp);
  state.gridMix = lerp(state.gridMix, state.grid ? 1 : 0, damp);
  const p = state.progress;
  const gallery = smooth(.57, .82, p);
  const introOpacity = reducedMotion.matches ? 1 : smooth(.5, 1.7, elapsed);
  const split = clamp(p / .25);
  const heroOpacity = (1 - smooth(.08, .25, p)) * introOpacity;
  const storyOpacity = smooth(.16, .32, p) * (1 - smooth(.53, .71, p)) * introOpacity;
  headline.style.opacity = String(heroOpacity);
  headline.style.filter = `blur(${split * 5}px)`;
  heroWord.style.transform = `translateX(${-split * 210 * state.scale}px) rotate(${-split * 3}deg)`;
  heroYear.style.transform = `translateX(${split * 210 * state.scale}px) rotate(${split * 3}deg)`;
  storyHeadline.style.opacity = String(storyOpacity);
  storyHeadline.style.transform = `translateY(${(1 - smooth(.16, .32, p)) * 35 - smooth(.53, .71, p) * 45}px) scale(${lerp(1.12, 1, smooth(.16, .36, p))})`;
  storyHeadline.style.filter = `blur(${(1 - smooth(.16, .32, p)) * 6}px)`;
  storyHeadline.setAttribute('aria-hidden', String(storyOpacity < .1));
  galleryHeading.style.opacity = String(gallery * state.gridMix);
  galleryControls.hidden = p < .7;
  scrollCue.hidden = p >= .7;
  const chapter = p < .22 ? 0 : p < .7 ? 1 : 2;
  if (chapter !== state.chapter) {
    state.chapter = chapter;
    $('#sceneCount').innerHTML = `第${['一', '二', '三'][chapter]}幕 <i>/</i> 共三幕`;
    document.querySelectorAll('[data-chapter]').forEach((button, index) => {
      button.classList.toggle('active', index === chapter);
      if (index === chapter) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  posters.forEach((poster, index) => {
    const v = positionFor(index, elapsed);
    poster.hover = lerp(poster.hover, state.hover === index && !state.dragging ? 1 : 0, damp);
    const grow = 1 + poster.hover * .055;
    poster.element.style.width = `${v.width * state.scale}px`;
    poster.element.style.height = `${v.width * state.scale * 1.25}px`;
    poster.element.style.transform = `translate(-50%,-50%) translate3d(${v.x * state.scale}px,${v.y * state.scale}px,0) perspective(1100px) rotate(${v.rotate}deg) rotateY(${v.yaw}deg) scale(${grow})`;
    poster.element.style.filter = `blur(${Math.max(0, v.blur * state.scale * (1 - poster.hover))}px)`;
    poster.element.style.opacity = String(v.opacity);
    poster.element.style.zIndex = String(v.zIndex);
    const interactive = v.opacity > .15 && state.ready;
    poster.element.style.pointerEvents = interactive ? 'auto' : 'none';
    poster.element.tabIndex = interactive ? 0 : -1;
    poster.element.setAttribute('aria-hidden', String(!interactive));
  });
  const portraitIntro = reducedMotion.matches ? 1 : smooth(.1, 1.9, elapsed);
  const viewportScale = Math.min(state.scale, 1.4);
  const portraitScale = lerp(.55, 1, portraitIntro) * lerp(1, .73, gallery) * viewportScale * clamp(Number(content.portrait.scale) || 1, .65, 1.35);
  const portraitOpacity = (1 - state.gridMix * gallery) * (1 - gallery * .2);
  portraitAnchor.style.opacity = String(portraitOpacity);
  portraitVisual.style.transform = `perspective(1100px) rotateY(${state.pointerX * 7 + Math.sin(p * Math.PI * 2) * 12}deg) rotateX(${-state.pointerY * 3}deg) translateY(${reducedMotion.matches ? 0 : Math.sin(elapsed * .7) * 4}px) scale(${portraitScale})`;
  const activeIndex = ((Math.round(state.carousel) % works.length) + works.length) % works.length;
  const activeText = `第 ${activeIndex + 1} 张 · ${works[activeIndex].name}`;
  if ($('#activePhoto').textContent !== activeText) $('#activePhoto').textContent = activeText;
  const sideOpacity = 1 - gallery * .7;
  $('#sideLeft').style.opacity = String(sideOpacity);
  $('#sideRight').style.opacity = String(sideOpacity);
  requestAnimationFrame(animate);
}

resize();
requestAnimationFrame(animate);
const posterReady = Promise.all(posters.filter(({ image }) => image.hasAttribute('src')).map(({ image }) => image.decode().catch(() => undefined)));
const portraitReady = content.portrait.image ? portraitImage.decode().catch(() => undefined) : Promise.resolve();
await Promise.all([document.fonts.ready, posterReady, portraitReady]);
state.ready = true;
state.start = performance.now();
$('#loading').classList.add('done');
$('#loading').setAttribute('aria-hidden', 'true');
exhibition.dataset.loaded = 'true';

})().catch((error) => {
  console.error('相册初始化失败', error);
  const loading = document.getElementById('loading');
  if (loading) {
    loading.classList.remove('done');
    loading.removeAttribute('aria-hidden');
    loading.textContent = '相册加载失败，请使用新版浏览器重新打开。';
  }
});
