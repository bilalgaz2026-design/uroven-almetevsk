/* Аналитика без внешних счётчиков: события складываются в dataLayer.
   Когда заказчик даст ID Метрики или GA4, подключите его в head — события уже готовы. */
(() => {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.trackLevel !== 'function') {
    window.trackLevel = function (event, params) {
      const entry = Object.assign({ event }, params || {});
      window.dataLayer.push(entry);
      window.dispatchEvent(new CustomEvent('level:event', { detail: entry }));
    };
  }

  const track = window.trackLevel;
  const params = new URLSearchParams(window.location.search);
  const attribution = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((key) => {
    if (params.get(key)) attribution[key] = params.get(key);
  });
  track('page_view', Object.assign({ page: 'landing', city: 'Альметьевск' }, attribution));

  const sections = document.querySelectorAll('[data-track-view], #why, #work, #faq');
  if ('IntersectionObserver' in window) {
    const seen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id || entry.target.dataset.trackView;
        if (!id || seen.has(id)) return;
        seen.add(id);
        track('section_view', { section: id });
        if (id === 'prices') track('price_view', { section: 'prices' });
        if (id === 'reviews') track('reviews_view', { section: 'reviews' });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.25 });
    sections.forEach((section) => observer.observe(section));
  }

  document.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      const summary = item.querySelector('summary');
      const question = summary ? summary.textContent.replace(/\s+/g, ' ').trim() : 'unknown';
      track('faq_open', { question });
    });
  });

  const depths = [25, 50, 75, 90];
  const reached = new Set();
  let ticking = false;
  function measureDepth() {
    ticking = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const percent = Math.round((window.scrollY / scrollable) * 100);
    depths.forEach((mark) => {
      if (percent >= mark && !reached.has(mark)) {
        reached.add(mark);
        track('scroll_depth', { percent: mark });
      }
    });
  }
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(measureDepth);
  }, { passive: true });
  measureDepth();
})();
