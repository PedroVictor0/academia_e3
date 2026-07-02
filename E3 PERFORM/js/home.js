/* ============================================================
   E3 PERFORM — HOME JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  injectNav('home');

  /* ── IMC CALCULATOR ── */
  const calcBtn   = document.getElementById('calc-imc');
  const resultEl  = document.getElementById('imc-result');
  const scoreEl   = document.getElementById('imc-score');
  const catEl     = document.getElementById('imc-category');
  const fillEl    = document.getElementById('imc-fill');
  const msgEl     = document.getElementById('imc-msg');

  const categories = [
    { max: 18.5, label: 'Abaixo do peso',    color: '#5bc4f5', pct: 10,  msg: 'Você está abaixo do peso ideal. Um programa de hipertrofia guiado pelo nosso personal pode te ajudar a ganhar massa com saúde.' },
    { max: 24.9, label: 'Peso normal',        color: '#00c864', pct: 35,  msg: 'Ótimo! Seu IMC está na faixa saudável. Treine para manter e evoluir ainda mais com acompanhamento profissional.' },
    { max: 29.9, label: 'Sobrepeso',          color: '#ffd600', pct: 58,  msg: 'Você está com sobrepeso. Um plano personalizado com treino e orientação pode mudar esse cenário em poucos meses.' },
    { max: 34.9, label: 'Obesidade grau I',   color: '#ff9900', pct: 75,  msg: 'Chegou a hora de agir. Na E3 Perform você tem um personal do seu lado em cada treino para te conduzir com segurança.' },
    { max: 39.9, label: 'Obesidade grau II',  color: '#ff6600', pct: 88,  msg: 'É importante buscar acompanhamento profissional. Nossos trainers são experientes e trabalharão no seu ritmo.' },
    { max: 999,  label: 'Obesidade grau III', color: '#ff3c3c', pct: 99,  msg: 'Atenção redobrada. Na E3 Perform você tem suporte total para começar sua jornada com segurança e disciplina.' },
  ];

  calcBtn.addEventListener('click', () => {
    const h = parseFloat(document.getElementById('imc-altura').value);
    const w = parseFloat(document.getElementById('imc-peso').value);

    if (!h || !w || h < 100 || h > 250 || w < 30 || w > 300) {
      showToast('⚠️ Insira altura (100–250 cm) e peso (30–300 kg) válidos.');
      return;
    }

    const imc  = w / Math.pow(h / 100, 2);
    const cat  = categories.find(c => imc <= c.max);
    const disp = imc.toFixed(1);

    scoreEl.textContent    = disp;
    catEl.textContent      = cat.label;
    catEl.style.color      = cat.color;
    scoreEl.style.color    = cat.color;
    fillEl.style.width     = cat.pct + '%';
    fillEl.style.background = cat.color;
    msgEl.textContent      = cat.msg;

    resultEl.style.display = 'flex';
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* Enter key on inputs */
  ['imc-altura', 'imc-peso'].forEach(id => {
    document.getElementById(id)?.addEventListener('keydown', e => {
      if (e.key === 'Enter') calcBtn.click();
    });
  });

  /* ── MOD CARDS PARALLAX ── */
  document.querySelectorAll('.mod-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x    = (e.clientX - rect.left) / rect.width  - 0.5;
      const y    = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ── HERO STATS SUFFIX ── */
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach((el, i) => {
    const suffixes = ['+', '', '+'];
    el.dataset.suffix = suffixes[i] || '';
  });
});