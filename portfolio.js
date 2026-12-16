// Limit save gestures on artwork, including lightbox images. This isn't access control.
function preventMediaSave(event) {
  if (event.target.closest('main img, main video, .zoom, .still > a, dialog img')) {
    event.preventDefault();
  }
}
document.addEventListener('contextmenu', preventMediaSave);
document.addEventListener('dragstart', preventMediaSave);

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
const up = document.createElement('a');
up.className = 'up';
up.href = '#top';
up.setAttribute('aria-label','Back to Top');
up.textContent = '↑';
document.body.append(up);
const toggleUp = () => { up.hidden = window.scrollY < window.innerHeight };
window.addEventListener('scroll', toggleUp, {passive:true});
window.addEventListener('resize', toggleUp);
toggleUp();
function setMenu(open) {
  document.body.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
}
menu.addEventListener('click', () => setMenu(!document.body.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));
matchMedia('(max-width: 932px)').addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
const photos = Array.from(document.querySelectorAll('button.zoom'));
if (photos.length) {
  const viewer = document.createElement('dialog');
  viewer.setAttribute('aria-label', 'CLTHEN');
  viewer.innerHTML = '<img alt="" draggable="false"><p aria-live="polite"></p>' +
    '<button class="close" aria-label="Close">×</button>' +
    '<button class="prev" aria-label="Previous">‹</button>' +
    '<button class="next" aria-label="Next">›</button>';
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  let current = 0;
  function show(n) {
    current = (n + photos.length) % photos.length;
    const photo = photos[current];
    const original = photo.querySelector('img');
    image.src = original.src;
    image.alt = original.alt;
    caption.textContent = photo.querySelector('span')?.textContent || '';
    if (!viewer.open) viewer.showModal();
  }
  photos.forEach((photo, index) => photo.addEventListener('click', () => show(index)));
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.prev').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.next').addEventListener('click', () => show(current + 1));
  if (photos.length === 1) {
    viewer.querySelectorAll('.prev,.next').forEach(button => button.hidden = true);
  }
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close() });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  let startX = 0;
  viewer.addEventListener('touchstart', e => { startX = e.changedTouches[0].clientX }, { passive:true });
  viewer.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 55) show(current + (delta > 0 ? -1 : 1));
  }, { passive:true });
}

// A local preview opens YouTube directly. The hosted version loads the player on request.
const watch=document.querySelector('.watch');
if (watch && location.protocol==='https:') watch.addEventListener('click',event=>{
  if (event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
  event.preventDefault();
  const frame=document.createElement('iframe');
  frame.title='Clothing Transformation Effect';
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.src='https://www.youtube-nocookie.com/embed/'+watch.parentElement.dataset.movie+'?autoplay=1&playsinline=1';
  watch.replaceWith(frame);
  frame.focus();
});
