'use client';

import { Card, Group, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconSchool } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { Section } from './Section';
import { Reveal } from './Reveal';
import classes from './Education.module.css';

export function Education() {
  const t = useTranslations('education');
  const items = t.raw('items') as string[];

  return (
    <Section id="education" eyebrow={t('title')}>
      <Stack gap="md" maw={820} mx="auto">
        {items.map((item, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <Card className={classes.card} radius="lg" padding="lg">
              <Group wrap="nowrap" gap="md">
                <ThemeIcon
                  size={44}
                  radius="md"
                  variant="light"
                  color="accent"
                >
                  <IconSchool size={22} stroke={1.6} />
                </ThemeIcon>
                <Text className={classes.text}>{item}</Text>
              </Group>
            </Card>
          </Reveal>
        ))}
      </Stack>
    </Section>
  );
}
