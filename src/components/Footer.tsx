'use client';

import { Container, Group } from '@mantine/core';
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTelegram,
  IconMail
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { social } from '@/config/site';
import classes from './Footer.module.css';

const links = [
  { href: social.github, label: 'GitHub', icon: IconBrandGithub, external: true },
  { href: social.linkedin, label: 'LinkedIn', icon: IconBrandLinkedin, external: true },
  { href: social.telegram, label: 'Telegram', icon: IconBrandTelegram, external: true },
  { href: `mailto:${social.email}`, label: 'Email', icon: IconMail }
];

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className={classes.footer}>
      <Container size="lg" px="md">
        <Group justify="space-between" wrap="wrap" gap="md">
          <span className={classes.rights}>{t('rights')}</span>
          <Group gap="xs">
            {links.map(({ href, label, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className={classes.icon}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <Icon size={18} stroke={1.6} />
              </a>
            ))}
          </Group>
        </Group>
      </Container>
    </footer>
  );
}
