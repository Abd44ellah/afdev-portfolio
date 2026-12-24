/* =====================================================
   🛡️ أدوات الأمان
   ===================================================== */
function escapeHTML(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function safeURL(url) {
  if (!url) return '#';
  const u = String(url).trim();
  if (!u || u === '#') return '#';
  try {
    const parsed = new URL(u, location.href);
    if (['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol)) return parsed.href;
  } catch (e) {}
  return '#';
}
function sanitizeInput(text, maxLen = 500) {
  return String(text == null ? '' : text).trim().slice(0, maxLen);
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

/* =====================================================
   نظام الإشعارات
   ===================================================== */
const toastContainer = document.getElementById('toastContainer');
function showToast(msg, type = 'success') {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  toastContainer.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 3400);
}

/* =====================================================
   تحميل البيانات من JSON
   ===================================================== */
async function loadData(url) {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    console.error(`فشل تحميل ${url}:`, err);
    return null;
  }
}

/* =====================================================
   تهيئة الإعدادات
   ===================================================== */
function applySettings(settings) {
  if (!settings) return;

  document.querySelectorAll('[data-brand]').forEach(el => {
    const key = el.dataset.brand;
    if (settings.brand && settings.brand[key]) el.textContent = settings.brand[key];
  });

  document.querySelectorAll('[data-hero]').forEach(el => {
    const key = el.dataset.hero;
    if (settings.hero && settings.hero[key]) el.textContent = settings.hero[key];
  });

  document.querySelectorAll('[data-contact]').forEach(el => {
    const key = el.dataset.contact;
    if (settings.contact && settings.contact[key]) el.textContent = settings.contact[key];
  });

  document.querySelectorAll('[data-social]').forEach(el => {
    const key = el.dataset.social;
    if (settings.socials && settings.socials[key]) el.href = safeURL(settings.socials[key]);
  });

  const statsGrid = document.getElementById('statsGrid');
  if (statsGrid && Array.isArray(settings.stats)) {
    statsGrid.innerHTML = '';
    const delays = ['', 'd1', 'd2', 'd3'];
    settings.stats.forEach((stat, i) => {
      const card = document.createElement('div');
      card.className = `stat-card reveal ${delays[i] || ''}`;
      card.innerHTML = `
        <div class="stat-num" data-count="${+stat.value || 0}">0</div>
        <div class="stat-label">${escapeHTML(stat.label || '')}</div>
      `;
      statsGrid.appendChild(card);
    });
  }

  if (settings.brand && settings.brand.name) {
    document.title = `${settings.brand.name} | ${settings.brand.tagline || ''}`;
  }
}

/* =====================================================
   الخدمات
   ===================================================== */
function renderServices(services) {
  const grid = document.getElementById('servicesGrid');
  if (!grid || !Array.isArray(services)) return;

  grid.innerHTML = '';
  const delays = ['', 'd1', 'd2', 'd3', 'd4', 'd4'];

  services.forEach((srv, i) => {
    const card = document.createElement('div');
    card.className = `service-card reveal ${delays[i] || ''}`;
    const safeColor = ['ic-1','ic-2','ic-3','ic-4','ic-5','ic-6'].includes(srv.color) ? srv.color : 'ic-1';
    card.innerHTML = `
      <div class="service-icon ${safeColor}">${escapeHTML(srv.icon || '⚙️')}</div>
      <h4>${escapeHTML(srv.title || '')}</h4>
      <p>${escapeHTML(srv.description || '')}</p>
    `;
    grid.appendChild(card);
  });
}

/* =====================================================
   المشاريع
   ===================================================== */
const gradients = ['p1','p2','p3','p4','p5','p6'];
const emojis = ['💻','📱','🛒','📊','🔗','🎓'];

function renderProjects(projects) {
  const grid = document.getElementById('projectsGrid');
  if (!grid || !Array.isArray(projects)) return;

  grid.innerHTML = '';

  projects.forEach((p, i) => {
    const grad = gradients[i % gradients.length];
    const emoji = emojis[i % emojis.length];
    const hasImg = p.image && String(p.image).trim() !== '';
    const safeTitle = escapeHTML(p.title);
    const safeDesc = escapeHTML(p.description || '');
    const safeCat = ['web','mobile','desktop','api'].includes(p.category) ? p.category : 'web';
    const safeDemo = safeURL(p.demo);
    const safeRepo = safeURL(p.repo);
    const safeImg = (hasImg && /^(images\/|projects\/|https?:\/\/|data:image\/)/.test(p.image)) ? p.image : '';
    const tagsHtml = (Array.isArray(p.tags) ? p.tags : [])
      .map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('');

    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.cat = safeCat;
    card.innerHTML = `
      <div class="project-thumb ${grad} ${safeImg ? 'has-image' : ''}">
        ${safeImg ? `<img src="${escapeHTML(safeImg)}" alt="${safeTitle}" loading="lazy" data-emoji="${emoji}">` : emoji}
        <div class="thumb-overlay">
          <a href="${safeDemo}" target="_blank" rel="noopener noreferrer" class="overlay-btn" title="معاينة مباشرة">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
          <a href="${safeRepo}" target="_blank" rel="noopener noreferrer" class="overlay-btn" title="الكود المصدري">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          </a>
        </div>
      </div>
      <div class="project-body">
        <h4>${safeTitle}</h4>
        <p>${safeDesc}</p>
        <div class="project-tags">${tagsHtml}</div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('.project-thumb img').forEach(img => {
    img.addEventListener('error', () => {
      const thumb = img.closest('.project-thumb');
      if (!thumb) return;
      thumb.classList.remove('has-image');
      const span = document.createElement('span');
      span.textContent = img.dataset.emoji || '💻';
      img.replaceWith(span);
    });
  });

  applyFilter(document.querySelector('.filter-btn.active')?.dataset.filter || 'all');
}

function applyFilter(filter) {
  document.querySelectorAll('.project-card').forEach((card, i) => {
    const match = filter === 'all' || card.dataset.cat === filter;
    if (match) {
      card.classList.remove('hide');
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = `fadeUp .5s ease ${i * 0.07}s both`;
    } else {
      card.classList.add('hide');
    }
  });
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });
  applyFilter(document.querySelector('.filter-btn.active')?.dataset.filter || 'all');
}

/* =====================================================
   🖼️ اللوڨو الذكي: قص تلقائي لأيقونة AF عبر Canvas
   ===================================================== */
function cropLogoAuto(img) {
  try {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    if (!w || !h) return null;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);

    let data;
    try {
      data = ctx.getImageData(0, 0, w, h).data;
    } catch (e) {
      return null;
    }

    const ratio = w / h;
    // إذا كان اللوغو عريضاً (Banner)، نبحث عن الأيقونة في النصف الأيسر فقط
    const scanW = ratio > 1.5 ? Math.floor(w * 0.47) : w;

    let minX = w, minY = h, maxX = 0, maxY = 0;
    let found = false;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < scanW; x++) {
        const i = (y * w + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];

        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const spread = maxC - minC;
        const sum = r + g + b;

        // نلتقط الألوان المشبعة (الأزرق/السماوي/البرتقالي) أو الغامقة
        const isContent = a > 60 && (spread > 28 || sum < 520);

        if (isContent) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
          found = true;
        }
      }
    }

    if (!found) return null;

    const bw = maxX - minX;
    const bh = maxY - minY;
    if (bw < 8 || bh < 8) return null;

    const size = Math.max(bw, bh) * 1.18;
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    let sx = Math.round(cx - size / 2);
    let sy = Math.round(cy - size / 2);
    const sSize = Math.round(size);

    // قص مربع
    const outSize = 160;
    const out = document.createElement('canvas');
    out.width = outSize;
    out.height = outSize;
    const octx = out.getContext('2d');

    // خلفية بيضاء نقية
    octx.fillStyle = '#ffffff';
    octx.fillRect(0, 0, outSize, outSize);

    // تعبئة الفراغ إذا خرج القص عن أبعاد الصورة
    octx.drawImage(canvas, sx, sy, sSize, sSize, 0, 0, outSize, outSize);
    return out.toDataURL('image/png');
  } catch (e) {
    return null;
  }
}

function initLogo() {
  const boxes = document.querySelectorAll('[data-logo-box]');
  if (!boxes.length) return;

  const candidates = ['images/logo.png', 'logo.png'];
  let idx = 0;

  function setFallback() {
    boxes.forEach(box => {
      box.classList.remove('mode-custom', 'mode-full');
      box.classList.add('mode-fallback');
    });
  }

  function setImage(src) {
    boxes.forEach(box => {
      box.classList.remove('mode-fallback', 'mode-full');
      box.classList.add('mode-custom');
      const img = box.querySelector('[data-logo]');
      if (img) {
        img.src = src;
        img.style.display = 'block';
      }
    });
  }

  function tryNext() {
    if (idx >= candidates.length) {
      setFallback();
      return;
    }
    const path = candidates[idx++];
    const probe = new Image();
    probe.onload = () => {
      const cropped = cropLogoAuto(probe);
      if (cropped) {
        setImage(cropped);
      } else {
        // إذا تعذر القص، استعمل الصورة الأصلية إن كانت مربعة
        const ratio = probe.naturalWidth / probe.naturalHeight;
        if (ratio <= 1.5) {
          setImage(path);
        } else {
          setFallback();
        }
      }
    };
    probe.onerror = tryNext;
    probe.src = path;
  }
  tryNext();
}

/* =====================================================
   بديل الصور الشخصية
   ===================================================== */
function initImageFallbacks() {
  const fallback = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80';
  document.querySelectorAll('[data-photo]').forEach(img => {
    img.addEventListener('error', function handler() {
      this.removeEventListener('error', handler);
      this.src = fallback;
    });
    if (img.complete && img.naturalWidth === 0) {
      img.dispatchEvent(new Event('error'));
    }
  });
}

/* =====================================================
   عدّاد الزوار
   ===================================================== */
async function initVisitorCounter() {
  const el = document.getElementById('visitorCount');
  if (!el) return;
  const NS = 'afdev-portfolio-2025';
  const KEY = 'visits';
  const alreadyCounted = sessionStorage.getItem('afdev_counted');

  try {
    const endpoint = alreadyCounted
      ? `https://abacus.jasoncameron.dev/get/${NS}/${KEY}`
      : `https://abacus.jasoncameron.dev/hit/${NS}/${KEY}`;
    const res = await fetch(endpoint, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const count = Number(data.value || data.count || 0);
    if (!alreadyCounted) sessionStorage.setItem('afdev_counted', '1');
    el.textContent = count.toLocaleString('en-US');
  } catch (err) {
    let local = parseInt(localStorage.getItem('afdev_visits_local') || '0', 10);
    if (!alreadyCounted) {
      local++;
      localStorage.setItem('afdev_visits_local', local);
      sessionStorage.setItem('afdev_counted', '1');
    }
    el.textContent = local.toLocaleString('en-US');
  }
}

/* =====================================================
   التقييمات
   ===================================================== */
const RATINGS_KEY = 'afdev_ratings';
let selectedRating = 0;
let ratings = [];
try { ratings = JSON.parse(localStorage.getItem(RATINGS_KEY) || '[]'); if (!Array.isArray(ratings)) ratings = []; } catch (e) {}

function initRatings() {
  const starInput = document.getElementById('starInput');
  const avgRatingEl = document.getElementById('avgRating');
  const avgStarsEl = document.getElementById('avgStars');
  const ratingCountEl = document.getElementById('ratingCount');
  const submitRatingBtn = document.getElementById('submitRating');
  if (!starInput || !avgRatingEl) return;

  function renderStarInput() {
    starInput.querySelectorAll('button').forEach(btn => {
      btn.classList.toggle('active', +btn.dataset.star <= selectedRating);
    });
  }
  function renderRatingsAvg() {
    if (!ratings.length) {
      avgRatingEl.textContent = '—';
      avgStarsEl.textContent = '☆☆☆☆☆';
      ratingCountEl.textContent = 'لا توجد تقييمات بعد';
      return;
    }
    const sum = ratings.reduce((a, b) => a + b, 0);
    const avg = sum / ratings.length;
    avgRatingEl.textContent = avg.toFixed(1);
    const full = Math.round(avg);
    avgStarsEl.textContent = '★'.repeat(full) + '☆'.repeat(5 - full);
    ratingCountEl.textContent = `بناءً على ${ratings.length} تقييم`;
  }

  starInput.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      const star = +btn.dataset.star;
      starInput.querySelectorAll('button').forEach(b => b.classList.toggle('active', +b.dataset.star <= star));
    });
    btn.addEventListener('click', () => {
      selectedRating = +btn.dataset.star;
      renderStarInput();
    });
  });
  starInput.addEventListener('mouseleave', renderStarInput);

  submitRatingBtn.addEventListener('click', () => {
    if (!selectedRating) { showToast('⚠️ اختر عدد النجوم أولاً', 'error'); return; }
    if (ratings.length >= 20) { showToast('⚠️ لا يمكن إضافة المزيد', 'info'); return; }
    ratings.push(selectedRating);
    try { localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings)); } catch (e) {}
    renderRatingsAvg();
    selectedRating = 0;
    renderStarInput();
    showToast('⭐ شكراً لتقييمك!');
  });

  renderRatingsAvg();
  renderStarInput();
}

/* =====================================================
   التعليقات
   ===================================================== */
const COMMENTS_KEY = 'afdev_comments';
let comments = [];
try { comments = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '[]'); if (!Array.isArray(comments)) comments = []; } catch (e) {}

function initComments() {
  const commentForm = document.getElementById('commentForm');
  const commentName = document.getElementById('commentName');
  const commentText = document.getElementById('commentText');
  const commentsList = document.getElementById('commentsList');
  if (!commentForm || !commentsList) return;

  function saveComments() {
    try { localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments)); }
    catch (err) { showToast('⚠️ تخزين ممتلئ', 'error'); }
  }

  function renderComments() {
    commentsList.innerHTML = '';
    if (!comments.length) {
      commentsList.innerHTML = '<div class="comment-empty">لا توجد تعليقات بعد — كن أول من يشاركنا رأيه! 💬</div>';
      return;
    }
    [...comments].reverse().forEach((c, revIdx) => {
      const idx = comments.length - 1 - revIdx;
      const item = document.createElement('div');
      item.className = 'comment-item';
      const safeName = escapeHTML(c.name || 'زائر');
      const safeText = escapeHTML(c.text || '');
      const initial = (c.name || 'ز').trim().charAt(0).toUpperCase();
      item.innerHTML = `
        <div class="comment-avatar">${escapeHTML(initial)}</div>
        <div class="comment-body">
          <strong>${safeName}</strong>
          <small>${escapeHTML(c.date || '')}</small>
          <p>${safeText}</p>
        </div>
        <button class="comment-del" data-idx="${idx}" title="حذف">✕</button>
      `;
      commentsList.appendChild(item);
    });
    commentsList.querySelectorAll('.comment-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = +btn.dataset.idx;
        if (confirm('حذف هذا التعليق؟')) {
          comments.splice(idx, 1);
          saveComments();
          renderComments();
          showToast('🗑️ تم حذف التعليق');
        }
      });
    });
  }

  commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = sanitizeInput(commentText.value, 500);
    if (!text || text.length < 2) { showToast('⚠️ اكتب تعليقاً (حرفان على الأقل)', 'error'); return; }
    if (comments.length >= 50) { showToast('⚠️ حد التعليقات ممتلئ', 'info'); return; }
    comments.push({
      name: sanitizeInput(commentName.value, 40) || 'زائر',
      text,
      date: new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' })
    });
    saveComments();
    renderComments();
    commentForm.reset();
    showToast('💬 تم نشر تعليقك!');
  });

  renderComments();
}

/* =====================================================
   نموذج التواصل
   ===================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = sanitizeInput(document.getElementById('name').value, 60);
    const email = sanitizeInput(document.getElementById('email').value, 80);
    const subject = sanitizeInput(document.getElementById('subject').value, 120);
    const message = sanitizeInput(document.getElementById('message').value, 1000);
    if (!name || name.length < 2) { showToast('⚠️ اكتب اسمك الكامل', 'error'); return; }
    if (!isValidEmail(email)) { showToast('⚠️ البريد غير صحيح', 'error'); return; }
    if (!subject) { showToast('⚠️ اكتب موضوع الرسالة', 'error'); return; }
    if (!message || message.length < 10) { showToast('⚠️ الرسالة قصيرة جداً', 'error'); return; }
    showToast('✅ تم إرسال رسالتك! سنعود إليك قريباً');
    form.reset();
  });
}

/* =====================================================
   الوضع الليلي
   ===================================================== */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const iconMoon = document.getElementById('iconMoon');
  const iconSun = document.getElementById('iconSun');
  if (!themeToggle) return;
  const saved = localStorage.getItem('afdev_theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    iconMoon.style.display = 'none';
    iconSun.style.display = 'block';
  }
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('afdev_theme', 'light');
      iconMoon.style.display = 'block';
      iconSun.style.display = 'none';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('afdev_theme', 'dark');
      iconMoon.style.display = 'none';
      iconSun.style.display = 'block';
    }
  });
}

/* =====================================================
   التنقل
   ===================================================== */
function initNavigation() {
  const nav = document.getElementById('nav');
  const progressBar = document.getElementById('progressBar');
  const toTop = document.getElementById('toTop');
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (!nav || !navLinks) return;

  const sections = document.querySelectorAll('section[id]');
  const links = navLinks.querySelectorAll('a');

  function activateNav() {
    const pos = window.scrollY + 130;
    let current = 'home';
    sections.forEach(sec => { if (pos >= sec.offsetTop) current = sec.id; });
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
  }

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    toTop.classList.toggle('show', y > 500);
    activateNav();
  }, { passive: true });

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => { burger.classList.remove('open'); navLinks.classList.remove('open'); });
  });
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !burger.contains(e.target)) {
      burger.classList.remove('open'); navLinks.classList.remove('open');
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (target) { e.preventDefault(); window.scrollTo({ top: target.offsetTop - 72, behavior: 'smooth' }); }
    });
  });

  activateNav();
}

/* =====================================================
   تأثير الكتابة + الظهور + العدادات
   ===================================================== */
function initTypeEffect(words) {
  const el = document.getElementById('typedText');
  if (!el || !Array.isArray(words) || !words.length) return;
  let wordIndex = 0, charIndex = 0, isDeleting = false;
  function type() {
    const current = words[wordIndex];
    charIndex += isDeleting ? -1 : 1;
    el.textContent = current.substring(0, charIndex);
    let speed = isDeleting ? 45 : 92;
    if (!isDeleting && charIndex === current.length) { speed = 1700; isDeleting = true; }
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 320;
    }
    setTimeout(type, speed);
  }
  type();
}

function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const bar = entry.target.querySelector('.bar span');
        if (bar) setTimeout(() => { bar.style.width = bar.dataset.level + '%'; }, 200);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function initStatCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.count;
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 55));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current;
        }, 24);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => obs.observe(el));
}

/* =====================================================
   🚀 التشغيل الرئيسي
   ===================================================== */
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  initNavigation();
  initContactForm();
  initRatings();
  initComments();
  initLogo();
  initVisitorCounter();
  initImageFallbacks();

  const preloader = document.getElementById('preloader');
  if (preloader) setTimeout(() => preloader.classList.add('hide'), 400);
  window.addEventListener('load', () => {
    if (preloader) setTimeout(() => preloader.classList.add('hide'), 350);
  });

  const [settings, services, projects] = await Promise.all([
    loadData('data/settings.json'),
    loadData('data/services.json'),
    loadData('data/projects.json')
  ]);

  applySettings(settings);
  renderServices(services);
  renderProjects(projects);
  initFilters();

  initTypeEffect(settings?.hero?.typingWords || ['AF DEV | أفكار للتطوير']);
  initReveal();
  initStatCounters();
});