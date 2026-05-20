/**
 * Mundez Construction Ltd — Main JavaScript
 */

(function () {
  'use strict';

  const WHATSAPP = '260972268555';
  const PHONE_PRIMARY = '+260972268555';

  // Services data
  const services = [
    { icon: 'fa-house', title: 'House Construction', desc: 'Complete residential builds from foundation to keys — quality house construction Zambia families trust.' },
    { icon: 'fa-warehouse', title: 'Warehouse Construction', desc: 'Durable industrial and storage facilities built to specification and safety standards.' },
    { icon: 'fa-school', title: 'School Construction', desc: 'Educational facilities designed for safety, capacity, and long-term community use.' },
    { icon: 'fa-hospital', title: 'Hospital Construction', desc: 'Healthcare buildings with attention to compliance, hygiene, and structural integrity.' },
    { icon: 'fa-bolt', title: 'Electrical Wiring', desc: 'Professional electrical wiring Lusaka homes and businesses rely on — safe and certified.' },
    { icon: 'fa-plug', title: 'House Wiring', desc: 'Full house electrical systems, outlets, lighting circuits, and panel installations.' },
    { icon: 'fa-border-all', title: 'Ceiling Installation', desc: 'Expert ceiling installation Lusaka — PVC, gypsum, and board systems for any space.' },
    { icon: 'fa-table-cells', title: 'Ceiling Boards', desc: 'Quality ceiling board supply and professional installation for homes and offices.' },
    { icon: 'fa-layer-group', title: 'PVC Ceilings', desc: 'Water-resistant PVC ceiling solutions — modern, affordable, and easy to maintain.' },
    { icon: 'fa-square', title: 'Gypsum Ceilings', desc: 'Smooth gypsum ceiling finishes for elegant interiors and acoustic comfort.' },
    { icon: 'fa-grip', title: 'Tiling', desc: 'Floor and wall tiling for kitchens, bathrooms, and living spaces — precise and durable.' },
    { icon: 'fa-paint-roller', title: 'Painting', desc: 'Interior and exterior painting services Zambia — premium finishes that last.' },
    { icon: 'fa-hammer', title: 'Renovations', desc: 'Transform existing spaces with structural upgrades and modern finishing touches.' },
    { icon: 'fa-couch', title: 'Interior Finishing', desc: 'Complete interior packages — ceilings, paint, tiling, and custom details.' },
    { icon: 'fa-drafting-compass', title: 'Building Plans', desc: 'Professional building plans and architectural drawings for council approval.' },
    { icon: 'fa-home', title: 'House Plans', desc: 'Custom house plans tailored to your plot, budget, and lifestyle needs.' },
    { icon: 'fa-building', title: 'Commercial Construction', desc: 'Offices, shops, and commercial buildings — building contractors Zambia businesses choose.' }
  ];

  // Gallery images with categories
  const galleryImages = [
    { src: 'Assets/470187357_948805297311445_4885281864707788948_n.jpg', cat: 'houses', title: 'Modern Residential Build' },
    { src: 'Assets/475167012_971751101683286_5408200274886033208_n.jpg', cat: 'progress', title: 'Construction Progress' },
    { src: 'Assets/476438151_980994477425615_4225805523261628054_n.jpg', cat: 'houses', title: 'House Construction' },
    { src: 'Assets/652570095_1287608623430864_5987974101810542948_n.jpg', cat: 'ceilings', title: 'Ceiling Installation' },
    { src: 'Assets/652818759_1287612686763791_1243939032851708919_n.jpg', cat: 'ceilings', title: 'PVC Ceiling Work' },
    { src: 'Assets/653704139_1287610493430677_3256606932593318366_n.jpg', cat: 'progress', title: 'Site Progress' },
    { src: 'Assets/653721426_1291547939703599_8072709400705176933_n.jpg', cat: 'painting', title: 'Painting Project' },
    { src: 'Assets/654328091_1291680219690371_141733557430761418_n.jpg', cat: 'tiling', title: 'Tiling Work' },
    { src: 'Assets/667335754_1306289501562776_28537164444368739_n.jpg', cat: 'houses', title: 'Completed Home' },
    { src: 'Assets/675433609_1315836073941452_2243111238728408637_n.jpg', cat: 'wiring', title: 'Electrical Wiring' },
    { src: 'Assets/679451985_1320571013467958_8054075724046634463_n.jpg', cat: 'progress', title: 'Building Works' },
    { src: 'Assets/679490325_1321317423393317_6424882134510037841_n.jpg', cat: 'ceilings', title: 'Gypsum Ceiling' },
    { src: 'Assets/679525601_1321103403414719_8233051221950540666_n.jpg', cat: 'painting', title: 'Interior Painting' },
    { src: 'Assets/679701736_1320570933467966_8308034239407873167_n.jpg', cat: 'tiling', title: 'Floor Tiling' },
    { src: 'Assets/679780361_1320571003467959_4648689347262704817_n.jpg', cat: 'houses', title: 'Modern House Finish' },
    { src: 'Assets/679895289_1320570960134630_6251419221704012909_n.jpg', cat: 'progress', title: 'Construction Site' },
    { src: 'Assets/679944352_1321060943418965_127385613819552108_n.jpg', cat: 'wiring', title: 'House Wiring' },
    { src: 'Assets/680225426_1320272150164511_5070895384814008201_n.jpg', cat: 'ceilings', title: 'Ceiling Boards' },
    { src: 'Assets/680268943_1321334940058232_7579297676389154247_n.jpg', cat: 'painting', title: 'Exterior Painting' },
    { src: 'Assets/680275490_1320571050134621_2514601697059950773_n.jpg', cat: 'tiling', title: 'Bathroom Tiling' },
    { src: 'Assets/680439908_1321060656752327_6928341250348534040_n.jpg', cat: 'houses', title: 'Residential Project' },
    { src: 'Assets/680468076_1320571070134619_4748348166459623030_n.jpg', cat: 'progress', title: 'Structural Works' },
    { src: 'Assets/680645351_1322316616626731_2646641588243155823_n.jpg', cat: 'houses', title: 'Dream Home Build' },
    { src: 'Assets/681185922_1319339200257806_7226863770982180909_n.jpg', cat: 'ceilings', title: 'Ceiling Finishing' },
    { src: 'Assets/688278285_1327923046066088_3358471853371535181_n.jpg', cat: 'painting', title: 'Paint Finishing' },
    { src: 'Assets/698457182_1332995898892136_227674286550178038_n.jpg', cat: 'progress', title: 'Project Handover' }
  ];

  const categoryLabels = {
    houses: 'House Construction',
    ceilings: 'Ceiling Installation',
    painting: 'Painting',
    tiling: 'Tiling',
    wiring: 'Electrical Wiring',
    progress: 'Construction Progress'
  };

  // DOM Ready
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    renderServices();
    renderGallery();
    initLoader();
    initHeader();
    initNav();
    initHeroSlider();
    initServiceBannersSlider();
    initScrollTop();
    initCounters();
    initBeforeAfter();
    initGalleryFilters();
    initModal();
    initForms();
    initSmoothNav();
    initAOS();
    initLightbox();
  }

  // Render services grid
  function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    grid.innerHTML = services.map((s, i) => `
      <article class="service-card" data-aos="fade-up" data-aos-delay="${(i % 4) * 50}">
        <div class="service-card__icon"><i class="fa-solid ${s.icon}"></i></div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <button type="button" class="btn" data-modal="quote" data-service="${s.title}">Learn More</button>
      </article>
    `).join('');
  }

  // Render gallery
  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = galleryImages.map((img) => `
      <div class="gallery__item" data-category="${img.cat}" data-aos="fade-up">
        <a href="${img.src}" class="glightbox" data-gallery="mundez-gallery" data-glightbox="title: ${img.title}; description: ${categoryLabels[img.cat] || img.cat}">
          <img src="${img.src}" alt="${img.title} - Mundez Construction Ltd" loading="lazy">
          <div class="gallery__overlay">
            <span>${categoryLabels[img.cat] || img.cat}</span>
            <h4>${img.title}</h4>
          </div>
          <span class="gallery__zoom"><i class="fa-solid fa-expand"></i></span>
        </a>
      </div>
    `).join('');
  }

  // Loader
  function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('no-scroll');
      }, 1200);
    });

    document.body.classList.add('no-scroll');
  }

  // Header scroll state (optional — static header layout)
  function initHeader() {
    const header = document.getElementById('header');
    if (!header || !header.classList.contains('site-header')) return;
  }

  // Mobile navigation — tab bar layout
  function initNav() {
    const toggle = document.getElementById('navToggle');
    const navList = document.querySelector('.nav-tabs__list');
    const links = document.querySelectorAll('.nav-tabs__link');

    if (!toggle || !navList) return;

    toggle.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', open);
      document.body.classList.toggle('no-scroll', open);
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        navList.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // Scroll to top
  function initScrollTop() {
    const btn = document.getElementById('scrollTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Animated counters
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 2000;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  // Before & after slider
  function initBeforeAfter() {
    const range = document.getElementById('baRange');
    const afterWrap = document.querySelector('.ba-slider__after-wrap');
    const handle = document.getElementById('baHandle');

    if (!range || !afterWrap || !handle) return;

    const update = (val) => {
      afterWrap.style.width = `${val}%`;
      handle.style.left = `${val}%`;
    };

    range.addEventListener('input', (e) => update(e.target.value));
    update(range.value);
  }

  // Gallery filters
  function initGalleryFilters() {
    const filters = document.querySelectorAll('.gallery__filter');
    const items = () => document.querySelectorAll('.gallery__item');

    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        filters.forEach((f) => f.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        items().forEach((item) => {
          const show = filter === 'all' || item.dataset.category === filter;
          item.classList.toggle('hidden', !show);
        });
      });
    });
  }

  // Quote modal
  function initModal() {
    const modal = document.getElementById('quoteModal');
    if (!modal) return;

    const openModal = (serviceName) => {
      modal.hidden = false;
      document.body.classList.add('no-scroll');

      if (serviceName) {
        const select = document.getElementById('qService');
        if (select) {
          const option = Array.from(select.options).find((o) => o.text === serviceName);
          if (option) select.value = option.value || serviceName;
          else {
            const opt = document.createElement('option');
            opt.value = serviceName;
            opt.text = serviceName;
            opt.selected = true;
            select.appendChild(opt);
          }
        }
      }
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
    };

    document.querySelectorAll('[data-modal="quote"]').forEach((el) => {
      el.addEventListener('click', () => {
        const service = el.dataset.service || '';
        openModal(service);
      });
    });

    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  // Forms — opens WhatsApp / mailto with details
  function initForms() {
    const contactForm = document.getElementById('contactForm');
    const quoteForm = document.getElementById('quoteForm');

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!contactForm.checkValidity()) {
          contactForm.reportValidity();
          return;
        }

        const data = new FormData(contactForm);
        const name = data.get('name');
        const phone = data.get('phone');
        const email = data.get('email') || 'N/A';
        const service = data.get('service');
        const message = data.get('message');

        const text = encodeURIComponent(
          `New Contact from Website\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
        );

        showFormNote('formNote', 'Redirecting to WhatsApp...', 'success');
        setTimeout(() => {
          window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank');
          contactForm.reset();
        }, 800);
      });
    }

    if (quoteForm) {
      quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!quoteForm.checkValidity()) {
          quoteForm.reportValidity();
          return;
        }

        const data = new FormData(quoteForm);
        const text = encodeURIComponent(
          `Free Quote Request\n\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nService: ${data.get('service')}\n\nDetails:\n${data.get('message') || 'N/A'}`
        );

        showFormNote('quoteNote', 'Opening WhatsApp to send your quote request...', 'success');
        setTimeout(() => {
          window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank');
          quoteForm.reset();
          document.getElementById('quoteModal').hidden = true;
          document.body.classList.remove('no-scroll');
        }, 800);
      });
    }
  }

  function showFormNote(id, message, type) {
    const note = document.getElementById(id);
    if (!note) return;
    note.textContent = message;
    note.className = `form-note ${type}`;
  }

  // Active nav on scroll
  function initSmoothNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-tabs__link');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((s) => observer.observe(s));
  }

  // AOS
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? true : 'mobile'
      });
    } else {
      // Fallback: ensure content stays visible when AOS assets fail to load.
      document.querySelectorAll('[data-aos]').forEach((el) => {
        el.removeAttribute('data-aos');
        el.removeAttribute('data-aos-delay');
      });
    }
  }

  // Hero slider
  function initHeroSlider() {
    const slider = document.getElementById('heroSlider');
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll('.hero-sw__slide'));
    const dots = Array.from(slider.querySelectorAll('.hero-sw__dot'));
    const kickerEl = document.getElementById('heroKicker');
    const titleEl = document.getElementById('heroTitle');
    const textEl = document.getElementById('heroText');
    if (!slides.length) return;

    let current = Math.max(
      0,
      slides.findIndex((s) => s.classList.contains('is-active'))
    );
    let timer = null;

    const syncHeroCopy = (slide) => {
      if (!slide) return;
      if (kickerEl && slide.dataset.kicker) kickerEl.textContent = slide.dataset.kicker;
      if (titleEl && slide.dataset.title) titleEl.textContent = slide.dataset.title;
      if (textEl && slide.dataset.text) textEl.textContent = slide.dataset.text;
    };

    const activate = (index) => {
      slides[current].classList.remove('is-active');
      if (dots[current]) dots[current].classList.remove('is-active');

      current = (index + slides.length) % slides.length;

      slides[current].classList.add('is-active');
      if (dots[current]) dots[current].classList.add('is-active');
      syncHeroCopy(slides[current]);
    };

    const start = () => {
      if (slides.length < 2) return;
      clearInterval(timer);
      timer = setInterval(() => activate(current + 1), 5000);
    };

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        activate(index);
        start();
      });
    });

    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', start);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearInterval(timer);
      else start();
    });

    syncHeroCopy(slides[current]);
    start();
  }

  // Featured services slider
  function initServiceBannersSlider() {
    const slider = document.getElementById('serviceBanners');
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll('.service-banner'));
    const prevBtn = slider.querySelector('[data-service-slide="prev"]');
    const nextBtn = slider.querySelector('[data-service-slide="next"]');
    const dotsWrap = slider.querySelector('.service-banners__dots');
    if (!slides.length) return;

    const dots = [];
    let current = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));
    let timer = null;

    const setActive = (index) => {
      slides[current].classList.remove('is-active');
      if (dots[current]) dots[current].classList.remove('is-active');

      current = (index + slides.length) % slides.length;

      slides[current].classList.add('is-active');
      if (dots[current]) dots[current].classList.add('is-active');
    };

    if (dotsWrap) {
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `service-banners__dot${idx === current ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `Show featured service slide ${idx + 1}`);
        dot.addEventListener('click', () => {
          setActive(idx);
          start();
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    const start = () => {
      if (slides.length < 2) return;
      clearInterval(timer);
      timer = setInterval(() => setActive(current + 1), 4200);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        setActive(current - 1);
        start();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        setActive(current + 1);
        start();
      });
    }

    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', start);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearInterval(timer);
      else start();
    });

    start();
  }

  // GLightbox
  function initLightbox() {
    if (typeof GLightbox !== 'undefined') {
      GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        autoplayVideos: false
      });
    }
  }
})();
