(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];


  // Three-second brand intro on first page entry.
  const introLoader = $('.intro-loader');
  if (introLoader) {
    document.body.classList.add('intro-playing');
    window.setTimeout(() => {
      introLoader.classList.add('is-finished');
      document.body.classList.remove('intro-playing');
      window.setTimeout(() => introLoader.remove(), 600);
    }, 1750);
  }

  // Keep the hero film on the exact embed configuration currently used by
  // the center's official homepage. Autoplay is muted and starts on page load.
  // No poster, click-to-load layer, or fallback prompt covers the player.
  const heroFrame = $('#hero-video-player');
  if (heroFrame) {
    heroFrame.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; web-share');
    heroFrame.setAttribute('loading', 'eager');
    // Re-assigning the source once ensures the full official parameter set is used.
    const heroVideoId = 'e2Wpd3mLwVQ';
    const officialEmbed = `https://www.youtube.com/embed/${heroVideoId}?autoplay=1&controls=0&disablekb=1&enablejsapi=1&iv_load_policy=3&loop=1&modestbranding=1&mute=1&playlist=${heroVideoId}&rel=0`;
    if (heroFrame.getAttribute('src') !== officialEmbed) heroFrame.setAttribute('src', officialEmbed);
  }

  // Header gains a little depth after the page starts moving.
  const siteHeader = $('.site-header');
  const updateHeader = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Slide-out navigation
  const trigger = $('.menu-trigger');
  const drawer = $('.site-drawer');
  const scrim = $('.drawer-scrim');
  const close = $('.drawer-close');
  if (trigger && drawer && scrim && close) {
    const openMenu = () => {
      drawer.classList.add('is-open');
      scrim.hidden = false;
      requestAnimationFrame(() => scrim.classList.add('is-visible'));
      drawer.setAttribute('aria-hidden', 'false');
      trigger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
      close.focus();
    };
    const closeMenu = () => {
      drawer.classList.remove('is-open');
      scrim.classList.remove('is-visible');
      drawer.setAttribute('aria-hidden', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      window.setTimeout(() => { scrim.hidden = true; }, 360);
      trigger.focus();
    };
    trigger.addEventListener('click', openMenu);
    close.addEventListener('click', closeMenu);
    scrim.addEventListener('click', closeMenu);
    $$('.drawer-nav a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) closeMenu();
    });
  }

  // Reading progress at the very top of the page
  const progressBar = $('.page-progress span');
  const updateProgress = () => {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Reveal sections only when they enter the viewport
  const revealItems = $$('.reveal');
  revealItems.forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${(index % 3) * 90}ms`);
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        // Re-trigger the entrance transition every time the element enters/leaves view.
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -55px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));

  // Repeatable topic selector.
  const topicContent = {
    reef: { index:'01 / REEF', kicker:'MARINE CONSERVATION', title:'珊瑚礁保育',
      text:'關注珊瑚礁生態與海洋棲地保育，讓更多人認識海洋生態的重要性。',
      image:'https://cfmar.nkust.edu.tw/var/file/51/1051/img/470509454.jpg', alt:'珊瑚礁現場浮潛調查' },
    safety: { index:'02 / SAFETY', kicker:'OCEAN SAFETY EDUCATION', title:'海域安全教育',
      text:'透過海域安全知識與教育推廣，提升大眾對海域活動與安全觀念的認識。',
      image:'https://cfmar.nkust.edu.tw/var/file/51/1051/img/2319/377985689.jpg', alt:'海域安全訓練與CPR實作' },
    literacy: { index:'03 / LITERACY', kicker:'OCEAN LITERACY', title:'海洋素養教育',
      text:'從海洋知識與環境議題出發，建立理解海洋、關心海洋的基礎素養。',
      image:'assets/ocean-literacy-group.webp', alt:'海岸現場團體活動' }
  };
  const topicButtons = $$('.topic-button');
  const topicImage = $('#topic-image');
  const topicCopy = $('.topic-detail-copy');
  const selectTopic = key => {
    const item = topicContent[key];
    if (!item) return;
    topicButtons.forEach(button => {
      const active = button.dataset.topic === key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    $('#topic-image-label').textContent = item.index;
    $('#topic-kicker').textContent = item.kicker;
    $('#topic-title').textContent = item.title;
    $('#topic-description').textContent = item.text;
    const detailPanel = $('#topic-detail');
    if (detailPanel) detailPanel.dataset.topic = key;
    const selectedIndex = $('.topic-detail-index b');
    if (selectedIndex) selectedIndex.textContent = item.index.slice(0, 2);
    if (topicImage) {
      topicImage.classList.add('is-changing');
      window.setTimeout(() => {
        topicImage.src = item.image;
        topicImage.alt = item.alt;
        requestAnimationFrame(() => topicImage.classList.remove('is-changing'));
      }, 180);
    }
    if (topicCopy) {
      topicCopy.classList.remove('topic-copy-enter');
      void topicCopy.offsetWidth;
      topicCopy.classList.add('topic-copy-enter');
      window.setTimeout(() => topicCopy.classList.remove('topic-copy-enter'), 520);
    }
  };
  topicButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectTopic(button.dataset.topic));
    button.addEventListener('keydown', event => {
      if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const step = ['ArrowDown','ArrowRight'].includes(event.key) ? 1 : -1;
      const next = (index + step + topicButtons.length) % topicButtons.length;
      topicButtons[next].focus();
      selectTopic(topicButtons[next].dataset.topic);
    });
  });

  // Seamless continuous marquee. No hover-to-pause or pause button.
  const marqueeWindow = $('.marquee-window');
  const marqueeTrack = $('.marquee-track');
  if (marqueeWindow && marqueeTrack) {
    let dragging = false, startX = 0, startOffset = 0;
    marqueeWindow.addEventListener('pointerdown', event => {
      if (event.target.closest('a')) return;
      dragging = true;
      startX = event.clientX;
      const matrix = new DOMMatrixReadOnly(getComputedStyle(marqueeTrack).transform);
      startOffset = matrix.m41;
      marqueeTrack.style.animationPlayState = 'paused';
      marqueeWindow.setPointerCapture(event.pointerId);
    });
    marqueeWindow.addEventListener('pointermove', event => {
      if (!dragging) return;
      const half = marqueeTrack.scrollWidth / 2;
      let offset = startOffset + event.clientX - startX;
      if (half > 0) { if (offset > 0) offset -= half; if (offset < -half) offset += half; }
      marqueeTrack.style.animation = 'none';
      marqueeTrack.style.transform = `translateX(${offset}px)`;
    });
    const finishDrag = () => {
      if (!dragging) return;
      dragging = false;
      marqueeTrack.style.animation = '';
      marqueeTrack.style.transform = '';
      marqueeTrack.style.animationPlayState = '';
    };
    marqueeWindow.addEventListener('pointerup', finishDrag);
    marqueeWindow.addEventListener('pointercancel', finishDrag);
  }


})();
