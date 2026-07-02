/* ============================================================
   E3 PERFORM — MATRÍCULA JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  injectNav('matricula');

  const planPrices = { starter: 189, essential: 249, performance: 299, elite: 349 };
  const planNames  = { starter: 'Starter (2x)', essential: 'Essential (3x)', performance: 'Performance (4x)', elite: 'Elite (5x)' };

  let currentStep = 1;

  /* ── STEP NAVIGATION ── */
  function goToStep(n) {
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById('step-' + n).classList.add('active');

    document.querySelectorAll('.step-item').forEach((item, i) => {
      item.classList.remove('active', 'done');
      if (i + 1 < n) item.classList.add('done');
      if (i + 1 === n) item.classList.add('active');
    });

    document.querySelectorAll('.step-line').forEach((line, i) => {
      line.classList.toggle('done', i + 1 < n);
    });

    currentStep = n;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('.step-next').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = parseInt(btn.dataset.next);
      if (next === 2 && !validateStep1()) return;
      if (next === 3 && !validateStep2()) return;
      goToStep(next);
    });
  });

  document.querySelectorAll('.step-back').forEach(btn => {
    btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.back)));
  });

  /* ── URL PARAM: PRE-SELECT PLAN ── */
  const params = new URLSearchParams(window.location.search);
  const planoParam = params.get('plano');
  if (planoParam) {
    const radio = document.querySelector(`input[name="plano"][value="${planoParam}"]`);
    if (radio) radio.checked = true;
    updateSummary();
  }

  /* ── VALIDATION ── */
  function validateStep1() {
    const nome  = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const whats = document.getElementById('whats').value.trim();
    const cpf   = document.getElementById('cpf').value.trim();

    if (!nome || nome.split(' ').length < 2) { showToast('⚠️ Informe seu nome completo.'); return false; }
    if (!email || !email.includes('@')) { showToast('⚠️ Informe um e-mail válido.'); return false; }
    if (!whats || whats.length < 10) { showToast('⚠️ Informe seu WhatsApp.'); return false; }
    if (!cpf || cpf.length < 14) { showToast('⚠️ Informe seu CPF.'); return false; }
    return true;
  }

  function validateStep2() {
    const plano = document.querySelector('input[name="plano"]:checked');
    if (!plano) { showToast('⚠️ Selecione um plano.'); return false; }
    return true;
  }

  /* ── SUMMARY UPDATE ── */
  function updateSummary() {
    const planoEl  = document.querySelector('input[name="plano"]:checked');
    const unidEl   = document.querySelector('input[name="unidade"]:checked');
    const muayEl   = document.getElementById('muay-thai-add');
    const muayRow  = document.getElementById('s-muay-row');

    if (!planoEl) return;

    const plano  = planoEl.value;
    const unid   = unidEl ? unidEl.value : 'parnamirim';
    const hasMuay = muayEl && muayEl.checked;

    let base = planPrices[plano] || 299;
    if (unid === 'natal') base += 10;
    const total = base + (hasMuay ? 80 : 0);

    document.getElementById('s-plano').textContent  = planNames[plano] || 'Performance (4x)';
    document.getElementById('s-unidade').textContent = unid.charAt(0).toUpperCase() + unid.slice(1);
    document.getElementById('s-total').textContent   = 'R$ ' + total;
    if (muayRow) muayRow.style.display = hasMuay ? 'flex' : 'none';
  }

  document.querySelectorAll('input[name="plano"]').forEach(r => r.addEventListener('change', updateSummary));
  document.querySelectorAll('input[name="unidade"]').forEach(r => r.addEventListener('change', updateSummary));
  document.getElementById('muay-thai-add')?.addEventListener('change', updateSummary);
  updateSummary();

  /* ── PAYMENT METHOD TOGGLE ── */
  document.querySelectorAll('input[name="pagamento"]').forEach(r => {
    r.addEventListener('change', () => {
      const v = r.value;
      document.getElementById('card-form').style.display   = v === 'cartao' ? 'block' : 'none';
      document.getElementById('pix-form').style.display    = v === 'pix'    ? 'block' : 'none';
      document.getElementById('boleto-form').style.display = v === 'boleto' ? 'block' : 'none';
    });
  });

  /* ── CARD NUMBER MASK ── */
  document.getElementById('card-num')?.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  });
  document.getElementById('card-exp')?.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').replace(/^(\d{2})/, '$1/').slice(0, 5);
  });
  document.getElementById('cpf')?.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1-$2').slice(0, 14);
  });

  /* ── CONFIRM ── */
  document.getElementById('confirm-btn')?.addEventListener('click', () => {
    const pagEl = document.querySelector('input[name="pagamento"]:checked');
    const pag   = pagEl ? pagEl.value : 'cartao';

    if (pag === 'cartao') {
      const num  = document.getElementById('card-num').value.trim();
      const name = document.getElementById('card-name').value.trim();
      const exp  = document.getElementById('card-exp').value.trim();
      const cvv  = document.getElementById('card-cvv').value.trim();
      if (!num || num.replace(/\s/g,'').length < 16) { showToast('⚠️ Número do cartão inválido.'); return; }
      if (!name) { showToast('⚠️ Informe o nome no cartão.'); return; }
      if (!exp || exp.length < 5) { showToast('⚠️ Validade inválida.'); return; }
      if (!cvv || cvv.length < 3) { showToast('⚠️ CVV inválido.'); return; }
    }

    // Build success details
    const nome   = document.getElementById('nome').value.trim();
    const planoEl = document.querySelector('input[name="plano"]:checked');
    const plano   = planoEl ? planNames[planoEl.value] : 'Performance (4x)';
    const total   = document.getElementById('s-total').textContent;

    document.getElementById('success-details').innerHTML = `
      <div class="sd-row"><span>Nome</span><strong>${nome}</strong></div>
      <div class="sd-row"><span>Plano</span><strong>${plano}</strong></div>
      <div class="sd-row"><span>Valor</span><strong>${total}/mês</strong></div>
      <div class="sd-row"><span>Pagamento</span><strong style="text-transform:capitalize">${pag}</strong></div>
    `;

    goToStep(4);
    showToast('🎉 Matrícula confirmada! Bem-vindo(a) à E3 Perform!');
  });
});