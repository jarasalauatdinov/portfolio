'use client';

import { Button, Container, Group, Stack } from '@mantine/core';
import {
  IconArrowRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTelegram,
  IconMail,
  IconMapPin
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';

import { social } from '@/config/site';
import classes from './Hero.module.css';

const socialLinks = [
  { href: social.github, label: 'GitHub', icon: IconBrandGithub, external: true },
  {
    href: social.linkedin,
    label: 'LinkedIn',
    icon: IconBrandLinkedin,
    external: true
  },
  {
    href: social.telegram,
    label: 'Telegram',
    icon: IconBrandTelegram,
    external: true
  },
  { href: `mailto:${social.email}`, label: 'Email', icon: IconMail }
];

export function Hero() {
  const t = useTranslations('hero');
  const reduce = useReducedMotion();

  const item = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }
  });

  return (
    <section id="top" className={classes.hero}>
      <Container size="lg" px="md">
        <Stack gap="xl" maw={820}>
          <motion.div {...item(0)}>
            <span className={classes.available}>
              <span className={classes.dot} />
              {t('available')}
            </span>
          </motion.div>

          <motion.h1 {...item(0.08)} className={classes.title}>
            {t('greeting')}
          </motion.h1>

          <motion.p {...item(0.16)} className={classes.tagline}>
            {t('tagline')}
          </motion.p>

          <motion.div {...item(0.24)}>
            <Group gap={8} className={classes.location}>
              <IconMapPin size={18} stroke={1.6} />
              {t('location')}
            </Group>
          </motion.div>

          <motion.div {...item(0.32)}>
            <Group gap="md">
              <Button
                component="a"
                href="#projects"
                size="md"
                rightSection={<IconArrowRight size={18} />}
              >
                {t('ctaProjects')}
              </Button>
              <Button
                component="a"
                href="#contact"
                size="md"
                variant="default"
              >
                {t('ctaContact')}
              </Button>
            </Group>
          </motion.div>

          <motion.div {...item(0.4)}>
            <Group gap="xs">
              {socialLinks.map(({ href, label, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={classes.social}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <Icon size={20} stroke={1.6} />
                </a>
              ))}
            </Group>
          </motion.div>
        </Stack>
      </Container>
    </section>
  );
}
