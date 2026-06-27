'use client';

import { Card, Group, List, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconBriefcase, IconPointFilled } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { Section } from './Section';
import { Reveal } from './Reveal';
import classes from './Experience.module.css';

export function Experience() {
  const t = useTranslations('experience');
  const bullets = t.raw('bullets') as string[];

  return (
    <Section id="experience" eyebrow={t('title')}>
      <Reveal>
        <Card className={classes.card} radius="lg" padding="xl">
          <Group justify="space-between" align="flex-start" wrap="nowrap" mb="lg">
            <Group align="flex-start" wrap="nowrap" gap="md">
              <ThemeIcon
                size={52}
                radius="md"
                variant="light"
                color="accent"
                className={classes.icon}
              >
                <IconBriefcase size={26} stroke={1.6} />
              </ThemeIcon>
              <Stack gap={2}>
                <Text className={classes.company}>{t('company')}</Text>
                <Text className={classes.role}>{t('role')}</Text>
              </Stack>
            </Group>
            <Text className={classes.date}>{t('date')}</Text>
          </Group>

          <List
            spacing="sm"
            className={classes.bullets}
            icon={
              <ThemeIcon size={18} radius="xl" variant="transparent" color="accent">
                <IconPointFilled size={14} />
              </ThemeIcon>
            }
          >
            {bullets.map((b, i) => (
              <List.Item key={i}>{b}</List.Item>
            ))}
          </List>
        </Card>
      </Reveal>
    </Section>
  );
}
