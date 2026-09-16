
/* ── Scroll header ── */
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
}

/* ── Mobile menu ── */
const mobileMenu = document.getElementById('mobile-menu');
const overlay    = document.getElementById('mob-overlay');
const hamburger  = document.getElementById('hamburger');
const closeMenu  = document.getElementById('close-menu');
function openMenu() {
  if (!mobileMenu || !overlay) return;
  mobileMenu.classList.add('open');
  overlay.classList.add('open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeMenuFn() {
  if (!mobileMenu || !overlay) return;
  mobileMenu.classList.remove('open');
  overlay.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenuFn();
});
if(hamburger) hamburger.addEventListener('click', openMenu);
if(closeMenu) closeMenu.addEventListener('click', closeMenuFn);
if(overlay)   overlay.addEventListener('click',   closeMenuFn);

/* ── Smooth scroll nav ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if(href === '#') return;
    if(href.startsWith('#/')) return; /* hash routes */
    const el = document.querySelector(href);
    if(el) {
      e.preventDefault();
      closeMenuFn();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── IntersectionObserver animations ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if(en.isIntersecting) {
      en.target.classList.add('visible');
      observer.unobserve(en.target);
    }
  });
}, { threshold: 0.1, rootMargin: '-40px' });
document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(el => observer.observe(el));

/* ── Hero canvas particles ── */
const canvas = document.getElementById('hero-canvas');
if(canvas) {
  const ctx = canvas.getContext('2d');
  let nodes = [];
  const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
  resize();
  window.addEventListener('resize', resize);
  for(let i=0;i<30;i++) nodes.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, vx:(Math.random()-.5)*.15, vy:(Math.random()-.5)*.15 });
  let raf;
  (function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    nodes.forEach(n => {
      n.x+=n.vx; n.y+=n.vy;
      if(n.x<0||n.x>canvas.width) n.vx*=-1;
      if(n.y<0||n.y>canvas.height) n.vy*=-1;
    });
    for(let i=0;i<nodes.length;i++) for(let j=i+1;j<nodes.length;j++) {
      const dx=nodes[i].x-nodes[j].x, dy=nodes[i].y-nodes[j].y, d=Math.hypot(dx,dy);
      if(d<160){ ctx.beginPath(); ctx.moveTo(nodes[i].x,nodes[i].y); ctx.lineTo(nodes[j].x,nodes[j].y); ctx.strokeStyle=`rgba(195,152,40,${(1-d/160)*.10})`; ctx.lineWidth=.5; ctx.stroke(); }
    }
    nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x,n.y,1.5,0,Math.PI*2); ctx.fillStyle='rgba(195,155,50,0.14)'; ctx.fill(); });
    raf = requestAnimationFrame(draw);
  })();
}

/* ── Gallery carousel ── */
(function() {
  let events = [], cur = 0, timer = null;
  const slider = document.getElementById('gallery-slider');
  if(!slider) return;

  // Load gallery data. Avoid fetch() for file:// pages because browsers block
  // local JSON requests under the file origin. Use the bundled fallback first.
  const defaultEvents = [
    { title: 'Annual Day 2025', image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&q=80' },
    { title: 'TOSSEC Tech Fest', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80' },
    { title: 'Placement Drive 2025', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=80' },
    { title: 'Cultural Fest', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80' },
    { title: 'Sports Meet', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80' },
    { title: 'Alumni Reunion 2024', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80' }
  ];
  events = defaultEvents.slice();

  // On hosted deployments, allow gallery.json to override the bundled data.
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    fetch('./data/gallery.json', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : Promise.reject(new Error('Gallery data unavailable')))
      .then(data => {
        if (Array.isArray(data) && data.length) events = data;
        buildSlider();
      })
      .catch(() => buildSlider());
  } else {
    buildSlider();
  }

  function buildSlider() {
    const wrap = document.getElementById('gallery-slides');
    const dots = document.getElementById('gallery-dots');
    if(!wrap || !dots) return;
    wrap.innerHTML = '';
    dots.innerHTML = '';
    if(events.length === 0) {
      wrap.innerHTML = '<div class="gallery-slide active"><div class="gallery-placeholder"><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9l4-4 4 4 4-4 4 4"/><circle cx="8.5" cy="13.5" r="1.5"/></svg><span>Event photos coming soon</span></div></div>';
      return;
    }
    events.forEach((ev, i) => {
      const slide = document.createElement('div');
      slide.className = 'gallery-slide' + (i===0?' active':'');
      const frame = document.createElement('div');
      frame.style.cssText = 'width:100%;position:relative';

      const img = document.createElement('img');
      img.className = 'gallery-slide-img';
      img.src = typeof ev.image === 'string' ? ev.image : '';
      img.alt = typeof ev.title === 'string' ? ev.title : 'Gallery image';
      img.addEventListener('error', () => {
        frame.innerHTML = '';
        const fallback = document.createElement('div');
        fallback.className = 'gallery-placeholder';
        const label = document.createElement('span');
        label.textContent = typeof ev.title === 'string' ? ev.title : 'Event photo';
        fallback.appendChild(label);
        frame.appendChild(fallback);
      }, { once: true });

      const caption = document.createElement('div');
      caption.className = 'gallery-caption';
      caption.textContent = typeof ev.title === 'string' ? ev.title : 'Event';

      frame.append(img, caption);
      slide.appendChild(frame);
      wrap.appendChild(slide);
      const dot = document.createElement('button');
      dot.className = 'gallery-dot' + (i===0?' active':'');
      dot.addEventListener('click', () => goTo(i));
      dots.appendChild(dot);
    });
    autoplay();
  }

  function goTo(n) {
    if(!events.length) return;
    const slides = document.querySelectorAll('.gallery-slide');
    const dts    = document.querySelectorAll('.gallery-dot');
    slides[cur]?.classList.remove('active');
    dts[cur]?.classList.remove('active');
    cur = (n + events.length) % events.length;
    slides[cur]?.classList.add('active');
    dts[cur]?.classList.add('active');
  }

  function autoplay() {
    clearInterval(timer);
    timer = setInterval(() => goTo(cur+1), 3000);
  }

  const prev = document.getElementById('gallery-prev');
  const next = document.getElementById('gallery-next');
  if(prev) prev.addEventListener('click', () => { goTo(cur-1); autoplay(); });
  if(next) next.addEventListener('click', () => { goTo(cur+1); autoplay(); });
})();

/* ── Contact form ── */
(function() {
  const form = document.getElementById('contact-form');
  if(!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    const msg = document.getElementById('contact-success');
    if(msg) { msg.style.display = 'flex'; }
  });
})();
