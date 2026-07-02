/* ============================================================
   E3 PERFORM — SHARED JS (nav, footer, utils)
   ============================================================ */

/* ── PAGE LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) loader.classList.add('done');
  }, 900);
});

/* ── INJECT NAV ── */
function injectNav(activePage) {
  const pages = {
    home:       'index.html',
    planos:     'pages/planos.html',
    sobre:      'pages/sobre.html',
    matricula:  'pages/matricula.html',
    aluno:      'pages/aluno.html',
    contato:    'pages/contato.html',
  };

  const isSubPage = window.location.pathname.includes('/pages/');
  const prefix    = isSubPage ? '../' : '';

  const links = [
    { key: 'home',      label: 'Home' },
    { key: 'planos',    label: 'Planos' },
    { key: 'sobre',     label: 'Sobre' },
    { key: 'matricula', label: 'Matrícula' },
    { key: 'contato',   label: 'Contato' },
  ];

  const linksHtml = links.map(l => {
    const href  = prefix + pages[l.key];
    const cls   = l.key === activePage ? 'active' : '';
    const extra = l.key === 'matricula' ? ' nav-cta' : '';
    return `<li><a href="${href}" class="${cls}${extra}">${l.label}</a></li>`;
  }).join('');

  const mobileHtml = links.map(l => {
    const href = prefix + pages[l.key];
    return `<a href="${href}">${l.label}</a>`;
  }).join('');

  const logoHref = prefix + 'index.html';

  const navHtml = `
    <a href="${logoHref}" class="nav-logo">E3<span>PERFORM</span></a>
    <ul class="nav-links">${linksHtml}</ul>
    <button class="hamburger" id="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  `;

  const mobileMenuHtml = `<div class="mobile-menu" id="mobile-menu">${mobileHtml}</div>`;

  const navEl = document.getElementById('main-nav');
  if (navEl) {
    navEl.innerHTML = navHtml;
    navEl.insertAdjacentHTML('afterend', mobileMenuHtml);
  }

  // Scroll effect
  window.addEventListener('scroll', () => {
    navEl.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Hamburger
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobile-menu');
  if (ham && mob) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      mob.classList.toggle('open');
    });
  }
}

/* ── INJECT FOOTER ── */
function injectFooter() {
  const isSubPage = window.location.pathname.includes('/pages/');
  const prefix    = isSubPage ? '../' : '';

  const footerHtml = `
    <footer>
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${prefix}index.html" class="nav-logo">E3<span>PERFORM</span></a>
          <p>A academia onde cada treino é acompanhado de perto por um personal trainer do início ao fim. Sua evolução é nossa missão.</p>
          <div class="footer-social">
            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
            <a href="#" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Navegação</h4>
          <ul>
            <li><a href="${prefix}index.html">Home</a></li>
            <li><a href="${prefix}pages/planos.html">Planos</a></li>
            <li><a href="${prefix}pages/sobre.html">Sobre Nós</a></li>
            <li><a href="${prefix}pages/matricula.html">Matrícula Online</a></li>
            <li><a href="${prefix}pages/aluno.html">Área do Aluno</a></li>
            <li><a href="${prefix}pages/contato.html">Contato</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Modalidades</h4>
          <ul>
            <li><a href="#">Musculação</a></li>
            <li><a href="#">Funcional</a></li>
            <li><a href="#">Muay Thai</a></li>
            <li><a href="#">Personal Trainer</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contato</h4>
          <div class="contact-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>Parnamirim e Natal, RN</span>
          </div>
          <div class="contact-item">
            <i class="fab fa-whatsapp"></i>
            <span>(84) 99999-9999</span>
          </div>
          <div class="contact-item">
            <i class="fas fa-envelope"></i>
            <span>contato@e3perform.com.br</span>
          </div>
          <div class="contact-item">
            <i class="fas fa-clock"></i>
            <span>Seg–Sex: 6h–22h<br>Sáb: 8h–16h</span>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 E3 Perform. Todos os direitos reservados.</p>
        <div class="footer-legal">
          <a href="#">Privacidade</a>
          <a href="#">Termos de Uso</a>
        </div>
      </div>
    </footer>
  `;

  const footerEl = document.getElementById('main-footer');
  if (footerEl) footerEl.innerHTML = footerHtml;
}

/* ── INJECT WHATSAPP FLOAT ── */
function injectWhatsApp(number = '5584999999999', msg = 'Olá! Quero saber mais sobre a E3 Perform.') {
  const wa = document.createElement('a');
  wa.id   = 'whatsapp-float';
  wa.href = `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
  wa.target = '_blank';
  wa.rel    = 'noopener';
  wa.setAttribute('aria-label', 'WhatsApp');
  wa.innerHTML = '<i class="fab fa-whatsapp"></i>';
  document.body.appendChild(wa);
}

/* ── INJECT PAGE LOADER ── */
function injectLoader() {
  const el = document.createElement('div');
  el.id = 'page-loader';
  el.innerHTML = `
    <div class="loader-logo">E3<span>PERFORM</span></div>
    <div class="loader-bar-wrap"><div class="loader-bar"></div></div>
  `;
  document.body.prepend(el);
}

/* ── INJECT TOAST CONTAINER ── */
function injectToastContainer() {
  const el = document.createElement('div');
  el.id = 'toast-container';
  document.body.appendChild(el);
}

/* ── SCROLL REVEAL ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ── TOAST ── */
function showToast(message, duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  container.appendChild(t);
  setTimeout(() => {
    t.classList.add('hide');
    setTimeout(() => t.remove(), 400);
  }, duration);
}

/* ── COUNTER ANIMATION ── */
function animateCounter(el, target, duration = 1800) {
  const start = Date.now();
  const update = () => {
    const progress = Math.min((Date.now() - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target, parseInt(e.target.dataset.counter));
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => obs.observe(el));
}

/* ── INIT ALL SHARED ── */
document.addEventListener('DOMContentLoaded', () => {
  injectLoader();
  injectToastContainer();
  injectFooter();
  injectWhatsApp();
  initReveal();
  initCounters();
});