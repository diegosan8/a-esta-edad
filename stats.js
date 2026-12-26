// Estadísticas con Google Analytics. Cuenta visitas y partidas; nunca manda nombres, apuntes, respuestas ni el código de la sala.
// ID de medición de Otra ronda (es público; vacío: no mide nada).
const GA_ID = window.TEST_GA || 'G-Y2K126KREV';
(() => {
  const q = new URLSearchParams(location.search);
  try {
    // Entrar una vez con ?yo=1 deja de contar ese navegador; con ?yo=0 lo vuelve a contar.
    if (q.has('yo')) q.get('yo') === '0' ? localStorage.removeItem('no-contar') : localStorage.setItem('no-contar', '1');
    if (localStorage.getItem('no-contar')) { window.medir = () => {}; return; }
  } catch {}
  if (!GA_ID || (location.hostname === 'localhost' && !window.TEST_GA)) { window.medir = () => {}; return; }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag('js', new Date());
  // La dirección va sin parámetros ni #, porque ahí viaja la clave de la sala.
  const page_location = location.origin + location.pathname;
  gtag('set', { page_location, page_title: document.title });
  gtag('config', GA_ID, { page_location, allow_google_signals: false, allow_ad_personalization_signals: false });
  window.medir = (evento, datos) => gtag('event', evento, { ...datos, page_location });
  const aviso = document.getElementById('aviso'); if (aviso) aviso.hidden = false;
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.append(s);
})();
