// Small progressive enhancements. The site works without this file.
{
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // Table of contents: highlight the section on screen; start collapsed on small screens.
  const toc = document.querySelector('.toc');
  if (toc) {
    const det = toc.querySelector('details');
    if (det && window.matchMedia('(max-width: 960px)').matches) det.open = false;
    const links = [...toc.querySelectorAll('a[href^="#"]')];
    const byId = new Map(links.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          links.forEach((a) => a.classList.remove('on'));
          byId.get(e.target.id)?.classList.add('on');
        }
      }, { rootMargin: '-20% 0px -70% 0px' });
      byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    }
    links.forEach((a) => a.addEventListener('click', () => { if (det && window.matchMedia('(max-width: 960px)').matches) det.open = false; }));
  }

  // Search page: filter the guide cards as you type.
  const results = document.getElementById('search-results');
  if (results) {
    const input = document.getElementById('q');
    const status = document.getElementById('search-status');
    const cards = [...results.querySelectorAll('.gc')];
    const run = () => {
      const terms = norm(input.value).split(/\s+/).filter((t) => t.length > 1);
      let shown = 0;
      for (const c of cards) {
        const hay = norm(c.dataset.k || c.textContent);
        const ok = !terms.length || terms.every((t) => hay.includes(t) || hay.includes(t.replace(/(oes|aes|es|s)$/, '')) || hay.includes(t.replace(/oes$/, 'ao')));
        c.hidden = !ok;
        if (ok) shown++;
      }
      status.textContent = terms.length ? (shown ? `${shown} ${shown === 1 ? 'guia encontrado' : 'guias encontrados'}` : 'Nada por aqui ainda. Tente outra palavra, ou sugira esse guia na página de contato.') : '';
    };
    try { input.value = new URLSearchParams(location.search).get('q') || ''; } catch { /* sem query string */ }
    input.addEventListener('input', run);
    document.getElementById('search-form')?.addEventListener('submit', (e) => { e.preventDefault(); run(); });
    run();
  }

  // Count outbound store clicks (only if a privacy-friendly analytics script is configured).
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-store]');
    if (!a) return;
    const path = `saida/${a.dataset.store}/${a.dataset.pick || 'oferta'}`;
    try {
      if (window.goatcounter?.count) window.goatcounter.count({ path, title: a.textContent.trim(), event: true });
    } catch { /* analytics opcional */ }
  });
}
