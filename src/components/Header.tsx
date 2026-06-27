'use client';

import {
  Burger,
  Button,
  Container,
  Drawer,
  Group,
  Stack,
  Divider
} from '@mantine/core';
import { useDisclosure, useWindowScroll } from '@mantine/hooks';
import { IconDownload } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { LanguageSwitcher } from './LanguageSwitcher';
import { cvHref } from '@/config/site';
import classes from './Header.module.css';

const NAV = [
  { id: 'about', key: 'about' },
  { id: 'experience', key: 'experience' },
  { id: 'projects', key: 'projects' },
  { id: 'contact', key: 'contact' }
] as const;

export function Header() {
  const t = useTranslations('nav');
  const [opened, { open, close }] = useDisclosure(false);
  const [scroll] = useWindowScroll();
  const scrolled = scroll.y > 8;

  return (
    <header className={classes.header} data-scrolled={scrolled || undefined}>
      <Container size="lg" px="md" h="100%">
        <Group h="100%" justify="space-between" wrap="nowrap">
          <a href="#top" className={classes.logo}>
            Jaras
          </a>

          <Group gap={28} visibleFrom="sm" wrap="nowrap">
            <Group gap={28} component="nav" wrap="nowrap">
              {NAV.map((item) => (
                <a key={item.id} href={`#${item.id}`} className={classes.link}>
                  {t(item.key)}
                </a>
              ))}
            </Group>
            <LanguageSwitcher />
            <Button
              component="a"
              href={cvHref}
              size="sm"
              variant="white"
              color="dark"
              leftSection={<IconDownload size={16} />}
            >
              {t('downloadCv')}
            </Button>
          </Group>

          <Burger
            opened={opened}
            onClick={open}
            hiddenFrom="sm"
            size="sm"
            aria-label="Open navigation"
          />
        </Group>
      </Container>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="80%"
        title="Jaras"
        classNames={{ title: classes.logo, content: classes.drawer }}
      >
        <Stack gap="lg" mt="md">
          <Stack gap="md" component="nav">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={classes.drawerLink}
                onClick={close}
              >
                {t(item.key)}
              </a>
            ))}
          </Stack>
          <Divider />
          <Group justify="space-between">
            <span className={classes.drawerLabel}>Language</span>
            <LanguageSwitcher full />
          </Group>
          <Button
            component="a"
            href={cvHref}
            variant="white"
            color="dark"
            fullWidth
            leftSection={<IconDownload size={16} />}
            onClick={close}
          >
            {t('downloadCv')}
          </Button>
        </Stack>
      </Drawer>
    </header>
  );
}
