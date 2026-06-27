'use client';

import { SimpleGrid, Text, ThemeIcon } from '@mantine/core';
import {
  IconApi,
  IconBrandFigma,
  IconBrandGit,
  IconBrandHtml5,
  IconBrandJavascript,
  IconBrandMantine,
  IconBrandNextjs,
  IconBrandReact,
  IconBrandTypescript,
  type IconProps
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import type { ComponentType } from 'react';

import { Section } from './Section';
import { Reveal } from './Reveal';
import { skills, type SkillKey } from '@/config/site';
import classes from './Skills.module.css';

const ICONS: Record<SkillKey, ComponentType<IconProps>> = {
  typescript: IconBrandTypescript,
  javascript: IconBrandJavascript,
  react: IconBrandReact,
  nextjs: IconBrandNextjs,
  mantine: IconBrandMantine,
  htmlcss: IconBrandHtml5,
  rest: IconApi,
  git: IconBrandGit,
  figma: IconBrandFigma
};

export function Skills() {
  const t = useTranslations('skills');

  return (
    <Section id="skills" eyebrow={t('title')}>
      <SimpleGrid cols={{ base: 2, xs: 3, sm: 4, md: 5 }} spacing="md">
        {skills.map(({ key, label }, i) => {
          const Icon = ICONS[key];
          return (
            <Reveal key={key} delay={i * 0.04}>
              <div className={classes.tile}>
                <ThemeIcon
                  size={44}
                  radius="md"
                  variant="light"
                  color="accent"
                >
                  <Icon size={24} stroke={1.6} />
                </ThemeIcon>
                <Text className={classes.label}>{label}</Text>
              </div>
            </Reveal>
          );
        })}
      </SimpleGrid>
    </Section>
  );
}
