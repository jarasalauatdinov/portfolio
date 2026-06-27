'use client';

import { Group, Stack } from '@mantine/core';
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTelegram,
  IconMail
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { Section } from './Section';
import { Reveal } from './Reveal';
import { social } from '@/config/site';
import classes from './Contact.module.css';

export function Contact() {
  const t = useTranslations('contact');

  const links = [
    { href: `mailto:${social.email}`, label: t('email'), icon: IconMail },
    { href: social.linkedin, label: t('linkedin'), icon: IconBrandLinkedin, external: true },
    { href: social.github, label: t('github'), icon: IconBrandGithub, external: true },
    { href: social.telegram, label: t('telegram'), icon: IconBrandTelegram, external: true }
  ];

  return (
    <Section id="contact" eyebrow={t('title')} subtitle={t('body')}>
      <Reveal>
        <Stack align="center" gap="xl">
          <a href={`mailto:${social.email}`} className={classes.email}>
            {social.email}
          </a>

          <Group gap="sm" justify="center">
            {links.map(({ href, label, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className={classes.link}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <Icon size={20} stroke={1.6} />
                <span>{label}</span>
              </a>
            ))}
          </Group>
        </Stack>
      </Reveal>
    </Section>
  );
}
