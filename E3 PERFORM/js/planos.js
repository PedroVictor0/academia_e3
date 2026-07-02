/* ============================================================
   E3 PERFORM — PLANOS JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  injectNav('planos');

  /* ── UNIT TOGGLE ── */
  const prices = {
    parnamirim: [189, 249, 299, 349],
    natal:      [199, 259, 319, 369],
  };

  const unitBtns = document.querySelectorAll('.unit-btn');
  unitBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      unitBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const unit   = btn.dataset.unit;
      const values = prices[unit];
      const cards  = document.querySelectorAll('.plan-value');

      cards.forEach((el, i) => {
        const target = values[i];
        const current = parseInt(el.textContent);
        animateNum(el, current, target, 500);
      });
    });
  });

  function animateNum(el, from, to, duration) {
    const start = Date.now();
    const tick  = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = to;
    };
    requestAnimationFrame(tick);
  }

  /* ── FAQ ACCORDION ── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── URL PLAN HIGHLIGHT ── */
  const params = new URLSearchParams(window.location.search);
  const plano  = params.get('plano');
  if (plano) {
    const map = { starter: 0, essential: 1, performance: 2, elite: 3 };
    const idx = map[plano];
    if (idx !== undefined) {
      const cards = document.querySelectorAll('.plan-card');
      if (cards[idx]) {
        cards[idx].style.boxShadow = '0 0 0 2px var(--blue), 0 20px 60px rgba(0,191,255,0.2)';
        setTimeout(() => {
          cards[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 600);
      }
    }
  }
});