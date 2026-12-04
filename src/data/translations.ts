import {
  EDUCATION_ITEMS,
  MINSAIT_PROJECTS,
  PERSONAL_PROJECTS,
  PRIOR_EXPERIENCE,
  SITE_CONFIG,
  SKILL_CATEGORIES,
  UI_COPY,
  type Locale,
} from './portfolio.ts';

export type TranslationMap = Record<string, string>;

export function buildTranslations(locale: Locale): TranslationMap {
  const map: TranslationMap = {
    'meta.title': UI_COPY.meta.title[locale],
    'meta.description': UI_COPY.meta.description[locale],
    'nav.experience': UI_COPY.nav.experience[locale],
    'nav.about': UI_COPY.nav.about[locale],
    'nav.projects': UI_COPY.nav.projects[locale],
    'nav.skills': UI_COPY.nav.skills[locale],
    'nav.education': UI_COPY.nav.education[locale],
    'nav.contact': UI_COPY.nav.contact[locale],
    'nav.skipToContent': UI_COPY.nav.skipToContent[locale],
    'nav.toggleTheme': UI_COPY.nav.toggleTheme[locale],
    'nav.toggleLang': UI_COPY.nav.toggleLang[locale],
    'nav.openMenu': UI_COPY.nav.openMenu[locale],
    'hero.badge': UI_COPY.hero.badge[locale],
    'hero.role': UI_COPY.hero.role[locale],
    'hero.lead': UI_COPY.hero.lead[locale],
    'hero.ctaExperience': UI_COPY.hero.ctaExperience[locale],
    'hero.ctaContact': UI_COPY.hero.ctaContact[locale],
    'hero.ctaCvDownload': UI_COPY.hero.ctaCvDownload[locale],
    'hero.ctaCvPreview': UI_COPY.hero.ctaCvPreview[locale],
    'hero.copyEmail': UI_COPY.hero.copyEmail[locale],
    'hero.copiedEmail': UI_COPY.hero.copiedEmail[locale],
    'hero.location': SITE_CONFIG.location[locale],
    'hero.languages': SITE_CONFIG.languages[locale],
    'exp.eyebrow': UI_COPY.experience.eyebrow[locale],
    'exp.title': UI_COPY.experience.title[locale],
    'exp.subtitle': UI_COPY.experience.subtitle[locale],
    'exp.clientBadge': UI_COPY.experience.clientBadge[locale],
    'exp.sectorBadge': UI_COPY.experience.sectorBadge[locale],
    'exp.totalDuration': UI_COPY.experience.totalDuration[locale],
    'exp.currentTag': UI_COPY.experience.currentTag[locale],
    'exp.filterAll': UI_COPY.experience.filterAll[locale],
    'exp.priorToggleShow': UI_COPY.experience.priorToggleShow[locale],
    'exp.priorToggleHide': UI_COPY.experience.priorToggleHide[locale],
    'exp.priorLabel': UI_COPY.experience.priorLabel[locale],
    'about.eyebrow': UI_COPY.about.eyebrow[locale],
    'about.title': UI_COPY.about.title[locale],
    'projects.eyebrow': UI_COPY.projects.eyebrow[locale],
    'projects.title': UI_COPY.projects.title[locale],
    'projects.subtitle': UI_COPY.projects.subtitle[locale],
    'projects.viewGithub': UI_COPY.projects.viewGithub[locale],
    'projects.viewLive': UI_COPY.projects.viewLive[locale],
    'skills.eyebrow': UI_COPY.skills.eyebrow[locale],
    'skills.title': UI_COPY.skills.title[locale],
    'skills.subtitle': UI_COPY.skills.subtitle[locale],
    'skills.legendPro': UI_COPY.skills.legendPro[locale],
    'skills.legendLearning': UI_COPY.skills.legendLearning[locale],
    'education.eyebrow': UI_COPY.education.eyebrow[locale],
    'education.title': UI_COPY.education.title[locale],
    'education.subtitle': UI_COPY.education.subtitle[locale],
    'contact.eyebrow': UI_COPY.contact.eyebrow[locale],
    'contact.title': UI_COPY.contact.title[locale],
    'contact.subtitle': UI_COPY.contact.subtitle[locale],
    'contact.formName': UI_COPY.contact.formName[locale],
    'contact.formEmail': UI_COPY.contact.formEmail[locale],
    'contact.formSubject': UI_COPY.contact.formSubject[locale],
    'contact.formMessage': UI_COPY.contact.formMessage[locale],
    'contact.formSubmit': UI_COPY.contact.formSubmit[locale],
    'contact.formNote': UI_COPY.contact.formNote[locale],
    'contact.formSuccess': UI_COPY.contact.formSuccess[locale],
    'contact.formError': UI_COPY.contact.formError[locale],
    'cvModal.title': UI_COPY.cvModal.title[locale],
    'cvModal.note': UI_COPY.cvModal.note[locale],
    'cvModal.close': UI_COPY.cvModal.close[locale],
    'cvModal.download': UI_COPY.cvModal.download[locale],
    'footer.builtWith': UI_COPY.footer.builtWith[locale],
  };

  UI_COPY.hero.quickFacts.forEach((fact, idx) => {
    map[`hero.fact.${idx}.label`] = fact.label[locale];
    map[`hero.fact.${idx}.value`] = fact.value[locale];
  });

  MINSAIT_PROJECTS.forEach((project) => {
    map[`exp.${project.id}.title`] = project.title[locale];
    map[`exp.${project.id}.duration`] = project.duration[locale];
    map[`exp.${project.id}.period`] = project.period[locale];
    map[`exp.${project.id}.summary`] = project.summary[locale];
    project.highlights[locale].forEach((item, idx) => {
      map[`exp.${project.id}.highlight.${idx}`] = item;
    });
  });

  PRIOR_EXPERIENCE.forEach((item) => {
    map[`prior.${item.id}.role`] = item.role[locale];
    map[`prior.${item.id}.period`] = item.period[locale];
    map[`prior.${item.id}.type`] = item.type[locale];
    map[`prior.${item.id}.summary`] = item.summary[locale];
    item.highlights[locale].forEach((bullet, idx) => {
      map[`prior.${item.id}.highlight.${idx}`] = bullet;
    });
  });

  UI_COPY.about.paragraphs[locale].forEach((p, idx) => {
    map[`about.p.${idx}`] = p;
  });

  UI_COPY.about.pillars.forEach((pillar, idx) => {
    map[`about.pillar.${idx}.title`] = pillar.title[locale];
    map[`about.pillar.${idx}.desc`] = pillar.desc[locale];
  });

  UI_COPY.projects.filters.forEach((filter) => {
    map[`projects.filter.${filter.id}`] = filter.label[locale];
  });

  PERSONAL_PROJECTS.forEach((project) => {
    map[`project.${project.id}.title`] = project.title[locale];
    map[`project.${project.id}.desc`] = project.description[locale];
    map[`project.${project.id}.alt`] = project.imageAlt[locale];
  });

  UI_COPY.skills.filters.forEach((filter) => {
    map[`skills.filter.${filter.id}`] = filter.label[locale];
  });

  SKILL_CATEGORIES.forEach((cat) => {
    map[`skillCat.${cat.id}.title`] = cat.title[locale];
  });

  EDUCATION_ITEMS.forEach((edu) => {
    map[`edu.${edu.id}.degree`] = edu.degree[locale];
    map[`edu.${edu.id}.level`] = edu.level[locale];
  });

  return map;
}

export const TRANSLATIONS: Record<Locale, TranslationMap> = {
  es: buildTranslations('es'),
  en: buildTranslations('en'),
};
