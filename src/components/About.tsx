'use client';

import { useTranslations } from 'next-intl';

import { Section } from './Section';
import { Reveal } from './Reveal';
import classes from './About.module.css';

export function About() {
  const t = useTranslations('about');

  return (
    <Section id="about" eyebrow={t('title')}>
      <Reveal>
        <p className={classes.body}>{t('body')}</p>
      </Reveal>
    </Section>
  );
}
