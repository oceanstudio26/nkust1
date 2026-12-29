(() => {
  const textTargets = [
    '.hero h1', '.hero-intro', '.section-heading h2', '.section-heading-note',
    '.feature-text h3', '.feature-text p', '.topics-heading h2',
    '.topic-detail-copy h3', '.topic-detail-copy p', '.marquee-heading h2',
    '.marquee-heading>div:first-child>p:last-child', '.quick-links-heading h2'
  ];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = [...document.querySelectorAll(textTargets.join(','))];

  const prepare = (el) => {
    if (!el || el.dataset.textMotionReady === 'true') return;
    const original = el.textContent || '';
    if (!original.trim()) return;
    el.dataset.textMotionReady = 'true';
    el.classList.add('text-live');
    el.setAttribute('aria-label', original);
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let index = 0;
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      [...node.textContent].forEach(char => {
        const span = document.createElement('span');
        span.className = /\s/.test(char) ? 'live-space' : 'live-char';
        span.setAttribute('aria-hidden', 'true');
        if (!/\s/.test(char)) span.style.setProperty('--char-i', Math.min(index++, 48));
        span.textContent = char;
        fragment.appendChild(span);
      });
      node.parentNode.replaceChild(fragment, node);
    });
  };

  targets.forEach(prepare);
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-live'));
  } else {
    // Replays the character entrance every time the text returns to view.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const el = entry.target;
        if (entry.isIntersecting) {
          el.classList.remove('is-live');
          requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-live')));
        } else {
          el.classList.remove('is-live');
        }
      });
    }, { threshold: .22, rootMargin: '0px 0px -5% 0px' });
    targets.forEach(el => observer.observe(el));
  }

  // Topic selector swaps its text dynamically, so prepare the new words too.
  const topicPanel = document.querySelector('#topic-detail');
  if (topicPanel && !reduced) {
    const observer = new MutationObserver(() => {
      ['#topic-title', '#topic-description'].forEach(selector => {
        const el = topicPanel.querySelector(selector);
        if (!el || el.dataset.textMotionReady === 'true') return;
        prepare(el);
        requestAnimationFrame(() => el.classList.add('is-live'));
      });
    });
    observer.observe(topicPanel, { subtree: true, childList: true, characterData: true });
  }

  // A slow, restrained pointer parallax gives organic shapes a little depth.
  if (!reduced && window.matchMedia('(pointer:fine)').matches) {
    let pointerX = 0, pointerY = 0, frame = 0;
    const update = () => {
      document.documentElement.style.setProperty('--pointer-x', `${pointerX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${pointerY}px`);
      frame = 0;
    };
    window.addEventListener('pointermove', event => {
      pointerX = (event.clientX / window.innerWidth - .5) * 14;
      pointerY = (event.clientY / window.innerHeight - .5) * 14;
      if (!frame) frame = requestAnimationFrame(update);
    }, { passive: true });
  }
})();
