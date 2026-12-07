(() => {
  'use strict';

  const PROJECT_DETAILS = {
    medgemma: {
      category: 'HEALTHCARE AI · ACADEMIC PROJECT',
      title: 'MedGemma – Multimodal Medical System',
      summary:
        'A diagnostic support prototype built on MedGemma and fine-tuned across MRI imagery paired with clinical patient records.',
      highlights: [
        'Fine-tuned MedGemma on paired MRI scans and structured clinical datasets.',
        'Applied convolutional neural networks (CNNs) for visual feature extraction and pathology classification.',
        'Integrated transformer-based language modeling for diagnostic report interpretation.'
      ],
      tags: ['MedGemma', 'CNN', 'Transformers', 'MRI Data', 'Clinical NLP', 'Python'],
      repoUrl: 'https://github.com/Indhuja-s/Med-Gemma'
    },
    medivoice: {
      category: 'NLP & VOICE · ACADEMIC PROJECT',
      title: 'MediVoice – Voice Healthcare Booking',
      summary:
        'A voice-first medical scheduling portal built to streamline patient bookings through spoken requests and fast text lookup.',
      highlights: [
        'Built a conversational appointment workflow powered by natural language understanding.',
        'Integrated automatic speech recognition alongside text search for flexible user input.',
        'Implemented real-time slot scheduling backed by structured database queries.'
      ],
      tags: ['NLP', 'Speech Recognition', 'Live Scheduling', 'Python', 'SQL'],
      repoUrl: 'https://github.com/Indhuja-s'
    },
    slides: {
      category: 'FULL STACK · COPTERCODE INTERNSHIP (JUL – AUG 2026)',
      title: 'Role-Adaptive Presentation Studio',
      summary:
        'Co-developed during my Coptercode internship to transform brief topic prompts and speaker roles into structured slide decks.',
      highlights: [
        'Generated complete presentation outlines dynamically from topic and role inputs.',
        'Built automated template styling tailored to specific audience requirements.',
        'Collaborated across frontend components and backend application services.'
      ],
      tags: ['Full-Stack Development', 'Generative AI', 'Template Engine', 'HTML/CSS', 'Git/GitHub'],
      repoUrl: 'https://github.com/Indhuja-s'
    }
  };

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.hidden = !isOpen;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('click', (event) => {
      if (mobileDrawer.hidden) return;
      const headerEl = document.getElementById('site-header');
      if (headerEl && !headerEl.contains(event.target)) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Active Section Highlighting in Desktop Nav
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const targetId = link.getAttribute('href');
      return targetId && targetId.startsWith('#') ? document.querySelector(targetId) : null;
    })
    .filter(Boolean);

  if (observedSections.length > 0) {
    let ticking = false;
    let lockedHref = '';
    let lockIdleTimer = null;
    let lockMaxTimer = null;

    const setActiveHref = (activeHref) => {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
      });
    };

    const clearLock = () => {
      lockedHref = '';
      window.clearTimeout(lockIdleTimer);
      window.clearTimeout(lockMaxTimer);
    };

    const updateActiveNav = () => {
      ticking = false;
      if (lockedHref) {
        setActiveHref(lockedHref);
        return;
      }

      const lastSec = observedSections[observedSections.length - 1];
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body ? document.body.scrollHeight : 0
      );
      const atBottom = Math.ceil(window.innerHeight + window.scrollY) >= docHeight - 100;
      const lastRect = lastSec.getBoundingClientRect();
      if (atBottom || lastRect.top <= window.innerHeight * 0.58) {
        setActiveHref(`#${lastSec.id}`);
        return;
      }

      const anchorY = 160;
      let currentId = '';

      observedSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = sec.id;
        }
      });

      setActiveHref(currentId ? `#${currentId}` : '');
    };

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const href = link.getAttribute('href') || '';
        clearLock();
        lockedHref = href;
        setActiveHref(href);
        lockIdleTimer = window.setTimeout(() => {
          clearLock();
          updateActiveNav();
        }, 250);
        lockMaxTimer = window.setTimeout(() => {
          clearLock();
          updateActiveNav();
        }, 1600);
      });
    });

    const onScroll = () => {
      if (lockedHref) {
        window.clearTimeout(lockIdleTimer);
        lockIdleTimer = window.setTimeout(() => {
          clearLock();
          updateActiveNav();
        }, 160);
        return;
      }
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveNav);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActiveNav();
  }

  /* ------------------------------------------------------------------------
     3. Progressive Scroll Reveal (Safe Fallback Included)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-ready');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });

    // Safety fallback so content is never permanently hidden
    window.setTimeout(() => {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     4. Project Architecture Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalActions = document.getElementById('modal-actions');
  let lastTriggerEl = null;

  function openProjectModal(projectKey, triggerEl) {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modal) return;

    lastTriggerEl = triggerEl || null;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag-mono';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalActions.innerHTML = '';
    if (data.repoUrl) {
      const link = document.createElement('a');
      link.href = data.repoUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'btn btn-espresso btn-sm';
      link.textContent = data.repoUrl.includes('/Med-Gemma') ? 'Open Med-Gemma Repo ↗' : 'Visit GitHub Profile ↗';
      modalActions.appendChild(link);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('.project-detail-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const key = trigger.getAttribute('data-project');
      openProjectModal(key, trigger);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
      setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     5. Toast & Copy-to-Clipboard Actions
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  function fallbackCopy(text) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_err) {
      ok = false;
    }
    document.body.removeChild(temp);
    return ok;
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;

      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
          copied = true;
        } catch (_err) {
          copied = fallbackCopy(value);
        }
      } else {
        copied = fallbackCopy(value);
      }

      showToast(copied ? `Copied: ${value}` : `Value: ${value}`);
    });
  });

  /* ------------------------------------------------------------------------
     6. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
