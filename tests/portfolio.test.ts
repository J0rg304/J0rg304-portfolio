import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  EDUCATION_ITEMS,
  MINSAIT_PROJECTS,
  PERSONAL_PROJECTS,
  PRIOR_EXPERIENCE,
  SITE_CONFIG,
  SKILL_CATEGORIES,
} from '../src/data/portfolio.ts';
import { TRANSLATIONS } from '../src/data/translations.ts';

describe('Portfolio data integrity', () => {
  it('orders Minsait BBVA projects from most recent (current) to oldest', () => {
    assert.equal(MINSAIT_PROJECTS.length, 3);
    assert.equal(MINSAIT_PROJECTS[0].id, 'security-vulnerabilities');
    assert.equal(MINSAIT_PROJECTS[0].isCurrent, true);
    assert.equal(MINSAIT_PROJECTS[1].id, 'payments');
    assert.equal(MINSAIT_PROJECTS[2].id, 'mobile-channel-it-de');
    assert.equal(MINSAIT_PROJECTS.filter((p) => p.isCurrent).length, 1);
  });

  it('includes all 9 required skill categories with professional/learning separation', () => {
    assert.equal(SKILL_CATEGORIES.length, 9);
    const allSkills = SKILL_CATEGORIES.flatMap((c) => c.skills);
    assert.equal(allSkills.some((s) => s.origin === 'professional'), true);
    assert.equal(allSkills.some((s) => s.origin === 'learning'), true);
    assert.equal(allSkills.every((s) => s.name.trim().length > 0), true);
  });

  it('has unique IDs across experience, projects, skills, and education', () => {
    const checkUnique = (ids: string[]) => assert.equal(new Set(ids).size, ids.length);
    checkUnique(MINSAIT_PROJECTS.map((p) => p.id));
    checkUnique(PRIOR_EXPERIENCE.map((p) => p.id));
    checkUnique(PERSONAL_PROJECTS.map((p) => p.id));
    checkUnique(SKILL_CATEGORIES.map((c) => c.id));
    checkUnique(EDUCATION_ITEMS.map((e) => e.id));
  });

  it('maintains 1:1 translation key parity between ES and EN', () => {
    const esKeys = Object.keys(TRANSLATIONS.es).sort();
    const enKeys = Object.keys(TRANSLATIONS.en).sort();
    assert.deepEqual(esKeys, enKeys);
    for (const key of esKeys) {
      assert.ok(TRANSLATIONS.es[key].trim().length > 0, `Missing ES text for ${key}`);
      assert.ok(TRANSLATIONS.en[key].trim().length > 0, `Missing EN text for ${key}`);
    }
  });

  it('references existing local public assets and valid unified links', () => {
    assert.match(SITE_CONFIG.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    assert.equal(SITE_CONFIG.linkedinUrl, 'https://www.linkedin.com/in/jorge-cabrera-rodriguez-1b89b6306/');
    assert.equal(SITE_CONFIG.githubUrl, 'https://github.com/J0rg304');
    assert.equal(SITE_CONFIG.whatsappUrl, 'https://wa.me/34646166269');

    const publicDir = path.resolve(process.cwd(), 'public');
    assert.ok(fs.existsSync(path.join(publicDir, SITE_CONFIG.cvPath.replace(/^\//, ''))));
    assert.ok(fs.existsSync(path.join(publicDir, 'profile.jpg')));
    assert.ok(fs.existsSync(path.join(publicDir, 'favicon.svg')));

    for (const project of PERSONAL_PROJECTS) {
      if (project.image) {
        assert.ok(
          fs.existsSync(path.join(publicDir, project.image.replace(/^\//, ''))),
          `Missing image ${project.image}`
        );
      }
    }
  });
});
