'use client';

import { Badge, Container, Stack, Title } from '@mantine/core';
import type { ReactNode } from 'react';

import { Reveal } from './Reveal';
import classes from './Section.module.css';

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  centered = true,
  children
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={classes.section}>
      <Container size="lg" px="md">
        {(eyebrow || title) && (
          <Reveal>
            <Stack
              gap="sm"
              align={centered ? 'center' : 'flex-start'}
              mb={48}
              ta={centered ? 'center' : 'left'}
            >
              {eyebrow && (
                <Badge
                  variant="default"
                  radius="sm"
                  size="lg"
                  className={classes.eyebrow}
                >
                  {eyebrow}
                </Badge>
              )}
              {title && (
                <Title order={2} className={classes.title}>
                  {title}
                </Title>
              )}
              {subtitle && <p className={classes.subtitle}>{subtitle}</p>}
            </Stack>
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
