'use client';

import { Menu, UnstyledButton, Group, Text } from '@mantine/core';
import { IconChevronDown, IconWorld } from '@tabler/icons-react';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';

import { usePathname, useRouter } from '@/i18n/navigation';
import { locales, type Locale } from '@/i18n/routing';
import classes from './LanguageSwitcher.module.css';

const LABELS: Record<Locale, { short: string; full: string }> = {
  en: { short: 'EN', full: 'English' },
  ru: { short: 'RU', full: 'Русский' },
  uz: { short: 'UZ', full: "O'zbekcha" },
  kaa: { short: 'QR', full: 'Qaraqalpaqsha' }
};

export function LanguageSwitcher({ full = false }: { full?: boolean }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const change = (next: Locale) => {
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  };

  return (
    <Menu position="bottom-end" width={180} radius="md" withinPortal>
      <Menu.Target>
        <UnstyledButton
          className={classes.target}
          data-loading={isPending || undefined}
          aria-label="Change language"
        >
          <Group gap={6} wrap="nowrap">
            <IconWorld size={18} stroke={1.6} />
            <Text size="sm" fw={600}>
              {full ? LABELS[locale].full : LABELS[locale].short}
            </Text>
            <IconChevronDown size={14} stroke={1.6} />
          </Group>
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        {locales.map((l) => (
          <Menu.Item
            key={l}
            onClick={() => change(l)}
            data-active={l === locale || undefined}
            rightSection={
              <Text size="xs" c="dimmed">
                {LABELS[l].short}
              </Text>
            }
          >
            {LABELS[l].full}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
