/* Hrithik P.A — site behavior
   Smooth scroll, active-tab tracking, contact-form sketch. */

(() => {
  // Smooth scroll for tab nav (no scrollIntoView — use scrollTo for control).
  const headerOffset = 70;
  document.querySelectorAll('nav.tabs a[href^="#"], a[data-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      history.replaceState(null, '', '#' + id);
    });
  });

  // Active tab highlighting based on which section is in view.
  const tabs = [...document.querySelectorAll('nav.tabs a.tab')];
  const sections = tabs.map((t) => document.getElementById(t.getAttribute('href').slice(1))).filter(Boolean);

  const setActive = (id) => {
    tabs.forEach((t) => t.classList.toggle('active', t.getAttribute('href') === '#' + id));
  };

  const obs = new IntersectionObserver(
    (entries) => {
      // Pick the topmost-visible section.
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach((s) => obs.observe(s));

  // Contact form — saves to localStorage as a sketch. Wire to your email
  // service (Formspree, Netlify Forms, etc.) for real delivery.
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      data._sent_at = new Date().toISOString();
      try {
        const all = JSON.parse(localStorage.getItem('hrithik_messages') || '[]');
        all.push(data);
        localStorage.setItem('hrithik_messages', JSON.stringify(all));
      } catch {}
      form.style.display = 'none';
      const thanks = document.querySelector('.form-thanks');
      if (thanks) {
        thanks.classList.add('show');
        const nameEl = thanks.querySelector('[data-name]');
        if (nameEl && data.name) nameEl.textContent = data.name.split(' ')[0];
      }
    });
  }
})();
