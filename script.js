const scene1 = document.getElementById('scene1');
const scene2 = document.getElementById('scene2');
const scene3 = document.getElementById('scene3');
const scene4 = document.getElementById('scene4');

const iframe = document.querySelector('#popupVideo iframe');
iframe.src = iframe.src;

const circleBack = document.getElementById('toScene4');
const opened = new Set();            // remembers which popups have been opened

// Scene 1 and 2
// Zoom IN: screen 1 grows past the viewer, screen 2 grows from small to full size
document.getElementById('toScene2').addEventListener('click', () => {
  scene1.classList.remove('active');
  scene1.classList.add('past');
  scene2.classList.add('active');
});

// Scene 2 and 3
document.getElementById('toScene3').addEventListener('click', () => {
  scene2.classList.remove('active');
  scene2.classList.add('past');
  scene3.classList.add('active');
});

// Scene 3 and 2
document.getElementById('toScene4').addEventListener('click', () => {
  scene3.classList.remove('active');
  scene3.classList.add('past');
  scene4.classList.add('active');
});

const popups = document.querySelectorAll('.popup');

function openPopup(id) {
  const p = document.getElementById(id);
  p.classList.add('open');
  opened.add(id);
  const v = p.querySelector('video');
  if (v) v.play().catch(() => {});      // ignore autoplay blocks
}

function closePopups() {
  popups.forEach(p => {
    p.classList.remove('open');
    const v = p.querySelector('video');
    if (v) { v.pause(); v.currentTime = 0; }
  });
  if (opened.size === 3) circleBack.classList.add('show');   // video + picture + mail all seen
}

document.getElementById('openVideo').addEventListener('click',   () => openPopup('popupVideo'));
document.getElementById('openPicture').addEventListener('click', () => openPopup('popupPicture'));
document.getElementById('openMail').addEventListener('click',    () => openPopup('popupMail'));

document.querySelectorAll('.circleClose').forEach(b => b.addEventListener('click', closePopups));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopups(); });

// ---- chat script ----
const chatScript = [
  { from: 'Cha Palida', side: 'right', text: 'YOOOO!! Its been 20 years tgt soooo' },
  { from: 'Cha Palida', side: 'right', text: 'I just wanna surprise us by making something special' },
  { from: 'Cha Palida', side: 'right', sticker: 'pics/scene4/sticker-draft.png' },
  { from: 'Jib/MP',     side: 'left',  sticker: 'pics/scene4/sticker-happy.png' },
  { from: 'Cha Palida', side: 'right', text: 'I wanted to finished this in October ... but I was too busy' },
  { from: 'Cha Palida', side: 'right', text: 'I decided to postpone the project and release it in December instead' },
  { from: 'Bo',         side:'left',   sticker: 'pics/scene4/sticker-love.png' },
  { from: 'Cha Palida', side: 'right', text: 'Happy Our 20th Anniversary!' },
];

let chatIndex = 0;                       // never reset, so the history stays when closed
const popupMail = document.getElementById('popupMail');
const chatBody  = document.getElementById('chatBody');

function showNextMessage() {
  if (chatIndex >= chatScript.length) return;

  const m = chatScript[chatIndex++];
  const row = document.createElement('div');
  row.className = `msg ${m.side}`;

  // show the name
  const name = document.createElement('div');
  name.className = 'name';
  name.textContent = m.from;
  row.appendChild(name);

  if (m.sticker) {
    const img = document.createElement('img');
    img.className = 'sticker';
    img.src = m.sticker;
    img.alt = 'sticker';
    row.appendChild(img);
  } else {
    const b = document.createElement('div');
    b.className = 'bubble';
    b.textContent = m.text;
    row.appendChild(b);
  }

  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// click anywhere on the folder/chat = next message (except the close button)
popupMail.addEventListener('click', e => {
  if (e.target.closest('.circleClose')) return;
  showNextMessage();
});

// open mail: first time shows the first message, later just shows the history
document.getElementById('openMail').addEventListener('click', () => {
  openPopup('popupMail');
  if (chatIndex === 0) showNextMessage();
});