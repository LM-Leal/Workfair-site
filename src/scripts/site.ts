import { medicao } from '../config/site.config';

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

// ---------------------------------------------------------------------
// Medição (DESLIGADA enquanto medicao.ativo = false)
// Antes de ligar, avalie o aviso de cookies exigido pela LGPD.
// ---------------------------------------------------------------------
function iniciarMedicao() {
  window.dataLayer = window.dataLayer || [];

  function gtag(..._args: unknown[]) {
    // O gtag.js exige o objeto "arguments", não uma lista comum.
    window.dataLayer.push(arguments);
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${medicao.ga4Id}`;
  document.head.append(script);

  gtag('js', new Date());
  gtag('config', medicao.ga4Id);
  gtag('config', medicao.adsId);

  document.addEventListener('click', (evento) => {
    // Só conta clique em botão que realmente abre o WhatsApp.
    const link = (evento.target as Element).closest('a[data-servico]');
    if (!link) return;
    const servico = link.getAttribute('data-servico');
    window.dataLayer.push({ event: 'whatsapp_click', servico });
    gtag('event', 'whatsapp_click', { servico });
    gtag('event', 'conversion', {
      send_to: `${medicao.adsId}/${medicao.adsRotuloConversao}`,
    });
  });
}

if (medicao.ativo) iniciarMedicao();

// ---------------------------------------------------------------------
// Menu do celular: fecha ao escolher um item ou apertar Esc.
// ---------------------------------------------------------------------
const menu = document.querySelector<HTMLDetailsElement>('#menu-celular');
if (menu) {
  menu.addEventListener('click', (evento) => {
    if ((evento.target as Element).closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
}

// ---------------------------------------------------------------------
// Aparição suave ao rolar. O que já está na tela nunca é escondido.
// ---------------------------------------------------------------------
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!semMovimento && 'IntersectionObserver' in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.classList.add('revelado');
        observador.unobserve(entrada.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  const abaixoDaDobra = [...document.querySelectorAll('[data-revelar]')].filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight,
  );

  for (const el of abaixoDaDobra) el.classList.add('revelar');
  requestAnimationFrame(() => {
    for (const el of abaixoDaDobra) {
      el.classList.add('revelar-pronto');
      observador.observe(el);
    }
  });
}
