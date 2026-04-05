/* ─── CONFIGURAÇÕES ─────────────────────────────────────── */
const WA_NUMBER = '5575988432994';
const MP_LINKS  = {
  '300': 'https://mpago.la/1sUz62m',
  '500': 'https://mpago.la/2Ja1fKx'
};

/* ─── NAV SCROLL ────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 30);
});

/* ─── MOBILE MENU ───────────────────────────────────────── */
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

/* ─── REVEAL ON SCROLL ──────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
revealEls.forEach(el => el.classList.add('hidden'));
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.remove('hidden');
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.08 });
revealEls.forEach(el => observer.observe(el));

/* ─── MODAL DE PAGAMENTO ────────────────────────────────── */
let currentPlan = {};

function openModal(planName, planPrice, planValue) {
  currentPlan = { name: planName, price: planPrice, value: planValue };
  document.getElementById('paymentContent').innerHTML = buildPaymentForm();
  document.getElementById('payModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('payModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('payModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

function buildPaymentForm() {
  const link = MP_LINKS[currentPlan.value] || '#';
  return `
    <h2 class="modal__title">FINALIZAR COMPRA</h2>
    <p class="modal__sub">Você está adquirindo a consultoria do Junior Personal Trainer.</p>
    <div class="modal__plan-info">
      <div>
        <div class="modal__plan-name">${currentPlan.name}</div>
        <div style="font-size:12px;color:var(--muted);">Acesso liberado após confirmação do pagamento</div>
      </div>
      <div class="modal__plan-price">${currentPlan.price}</div>
    </div>
    <a href="${link}" target="_blank"
       class="btn btn-primary"
       style="width:100%;justify-content:center;font-size:18px;padding:20px;display:flex;"
       onclick="closeModal()">
      🔒 Pagar com Mercado Pago →
    </a>
    <div style="display:flex;align-items:center;gap:8px;margin-top:18px;justify-content:center;flex-wrap:wrap;">
      <span style="background:#009ee3;color:#fff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:4px;">MERCADO PAGO</span>
      <span style="font-size:13px;color:var(--muted);">Cartão de crédito, débito ou PIX</span>
    </div>
    <div class="payment-notice" style="margin-top:16px;">🔒 Pagamento 100% seguro · Seus dados protegidos pelo Mercado Pago</div>
  `;
}

function goToWhatsApp() {
  const msg = encodeURIComponent(`Olá Junior! Acabei de comprar a ${currentPlan.name} (${currentPlan.price}) e estou pronto para começar minha transformação! 🚀`);
  window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
  closeModal();
}
