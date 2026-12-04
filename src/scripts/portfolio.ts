import type { Locale } from '../data/portfolio';
import { SITE_CONFIG, withBase } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';

const THEME_STORAGE_KEY = 'portfolio-theme';
const LOCALE_STORAGE_KEY = 'portfolio-locale';

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'es';
}

function applyLocale(locale: Locale): void {
  const dict = TRANSLATIONS[locale];
  document.documentElement.lang = locale;
  document.documentElement.dataset.locale = locale;

  if (dict['meta.title']) {
    document.title = dict['meta.title'];
  }
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict['meta.description']) {
    metaDesc.setAttribute('content', dict['meta.description']);
  }

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (key && dict[key] !== undefined) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll<HTMLImageElement>('[data-i18n-alt]').forEach((img) => {
    const key = img.dataset.i18nAlt;
    if (key && dict[key] !== undefined) {
      img.alt = dict[key];
    }
  });

  const langLabel = document.getElementById('lang-label');
  if (langLabel) {
    langLabel.textContent = locale === 'es' ? 'EN' : 'ES';
  }

  const priorToggle = document.getElementById('prior-exp-toggle');
  const priorText = document.getElementById('prior-toggle-text');
  if (priorToggle && priorText) {
    const expanded = priorToggle.getAttribute('aria-expanded') === 'true';
    const key = expanded ? 'exp.priorToggleHide' : 'exp.priorToggleShow';
    priorText.dataset.i18n = key;
    priorText.textContent = dict[key];
  }

  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors
  }
}

function initThemeToggle(): void {
  const button = document.getElementById('theme-toggle');
  if (!button) return;

  button.addEventListener('click', () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    const nextTheme = isLight ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors
    }
  });
}

function initLocaleToggle(): void {
  let currentLocale = getInitialLocale();
  if (currentLocale !== 'es') {
    applyLocale(currentLocale);
  }

  const button = document.getElementById('lang-toggle');
  if (!button) return;

  button.addEventListener('click', () => {
    currentLocale = currentLocale === 'es' ? 'en' : 'es';
    applyLocale(currentLocale);
  });
}

function initMobileMenu(): void {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!toggleBtn || !mobileNav) return;

  const setOpen = (open: boolean) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function initScrollSpy(): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const setActive = (id: string) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isMatch);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target.id) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0.1, 0.35, 0.6],
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initRevealAnimations(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  if (!items.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-enhanced');

  const revealInSection = (target: Element) => {
    const section = target.closest('section');
    if (section) {
      section.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
    } else {
      target.classList.add('is-visible');
    }
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealInSection(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '120px 0px 80px 0px', threshold: 0.01 }
  );

  items.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.1) {
      revealInSection(el);
    } else {
      observer.observe(el);
    }
  });
}

function initExperienceInteractions(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-exp-filter]'));
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-exp-item]'));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.expFilter;
      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      items.forEach((item) => {
        const match = target === 'all' || item.dataset.expItem === target;
        item.hidden = !match;
      });
    });
  });

  const priorToggle = document.getElementById('prior-exp-toggle');
  const priorPanel = document.getElementById('prior-exp-panel');
  const priorText = document.getElementById('prior-toggle-text');
  if (priorToggle && priorPanel && priorText) {
    priorToggle.addEventListener('click', () => {
      const expanded = priorToggle.getAttribute('aria-expanded') === 'true';
      const nextExpanded = !expanded;
      priorToggle.setAttribute('aria-expanded', String(nextExpanded));
      priorPanel.hidden = !nextExpanded;
      const locale = (document.documentElement.dataset.locale as Locale) || 'es';
      const key = nextExpanded ? 'exp.priorToggleHide' : 'exp.priorToggleShow';
      priorText.dataset.i18n = key;
      priorText.textContent = TRANSLATIONS[locale][key];
    });
  }
}

function initProjectFilters(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-project-filter]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-project-card]'));
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.projectFilter;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.filterGroup === filter;
        card.hidden = !match;
      });
    });
  });
}

function initSkillFilters(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-skill-filter]'));
  const categories = Array.from(document.querySelectorAll<HTMLElement>('[data-skill-category]'));
  if (!buttons.length || !categories.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.skillFilter;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      categories.forEach((category) => {
        const items = Array.from(category.querySelectorAll<HTMLElement>('[data-skill-item]'));
        let visibleCount = 0;
        items.forEach((item) => {
          const match = filter === 'all' || item.dataset.skillOrigin === filter;
          item.hidden = !match;
          if (match) visibleCount += 1;
        });
        category.hidden = visibleCount === 0;
      });
    });
  });
}

function initCopyEmail(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy-email]'));
  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      const email = button.dataset.copyEmail || SITE_CONFIG.email;
      const labelEl = button.querySelector<HTMLElement>('[data-copy-label]');
      const locale = (document.documentElement.dataset.locale as Locale) || 'es';

      try {
        await navigator.clipboard.writeText(email);
        if (labelEl) {
          labelEl.dataset.i18n = 'hero.copiedEmail';
          labelEl.textContent = TRANSLATIONS[locale]['hero.copiedEmail'];
          window.setTimeout(() => {
            const currentLocale = (document.documentElement.dataset.locale as Locale) || 'es';
            labelEl.dataset.i18n = 'hero.copyEmail';
            labelEl.textContent = TRANSLATIONS[currentLocale]['hero.copyEmail'];
          }, 2200);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

function initContactForm(): void {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  const feedback = document.getElementById('contact-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const locale = (document.documentElement.dataset.locale as Locale) || 'es';
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !subject || !message) {
      feedback.hidden = false;
      feedback.classList.add('is-error');
      feedback.textContent = TRANSLATIONS[locale]['contact.formError'];
      return;
    }

    feedback.hidden = false;
    feedback.classList.remove('is-error');
    feedback.textContent = TRANSLATIONS[locale]['contact.formSuccess'];

    const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailBody = encodeURIComponent(`Nombre / Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${mailSubject}&body=${mailBody}`;
  });
}

function initCvModal(): void {
  const modal = document.getElementById('cv-modal') as HTMLDialogElement | null;
  const openBtn = document.getElementById('open-cv-modal');
  const closeBtn = document.getElementById('close-cv-modal');
  const iframe = document.getElementById('cv-iframe') as HTMLIFrameElement | null;
  if (!modal || !openBtn || !closeBtn) return;

  openBtn.addEventListener('click', () => {
    if (iframe && !iframe.getAttribute('src') && iframe.dataset.src) {
      iframe.setAttribute('src', iframe.dataset.src);
    }
    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      window.open(withBase(SITE_CONFIG.cvPath), '_blank', 'noopener,noreferrer');
    }
  });

  const closeModal = () => {
    modal.close();
    if (iframe) {
      iframe.removeAttribute('src');
    }
  };

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('close', () => {
    if (iframe) {
      iframe.removeAttribute('src');
    }
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

export function initPortfolio(): void {
  initThemeToggle();
  initLocaleToggle();
  initMobileMenu();
  initScrollSpy();
  initRevealAnimations();
  initExperienceInteractions();
  initProjectFilters();
  initSkillFilters();
  initCopyEmail();
  initContactForm();
  initCvModal();
}

initPortfolio();
