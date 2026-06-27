'use client';

import { Badge, Button, Card, Group, Stack, Text } from '@mantine/core';
import {
  IconCode,
  IconExternalLink,
  IconLock
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { Section } from './Section';
import { Reveal } from './Reveal';
import { projects } from '@/config/site';
import classes from './Projects.module.css';

export function Projects() {
  const t = useTranslations('projects');

  return (
    <Section id="projects" eyebrow={t('title')}>
      <div className={classes.grid}>
        {projects.map((project, i) => {
          const title = t(`items.${project.key}.title`);
          const description = t(`items.${project.key}.description`);

          return (
            <Reveal key={project.key} delay={i * 0.08}>
              <Card className={classes.card} radius="lg" padding="lg">
                <Card.Section className={classes.thumb}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={title}
                      fill
                      sizes="(max-width: 48em) 100vw, 520px"
                      style={{ objectFit: 'cover' }}
                    />
                  ) : (
                    <span className={classes.thumbInitial} aria-hidden>
                      {title.charAt(0)}
                    </span>
                  )}
                </Card.Section>

                <Stack gap="md" mt="lg" className={classes.body}>
                  <Text className={classes.title}>{title}</Text>
                  <Text className={classes.description}>{description}</Text>

                  <Group gap={8}>
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="default"
                        radius="sm"
                        className={classes.tag}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </Group>

                  <Group gap="sm" mt="auto" pt="xs">
                    {project.liveUrl && (
                      <Button
                        component="a"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="sm"
                        leftSection={<IconExternalLink size={16} />}
                      >
                        {t('viewLive')}
                      </Button>
                    )}
                    {project.codeUrl ? (
                      <Button
                        component="a"
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="sm"
                        variant="default"
                        leftSection={<IconCode size={16} />}
                      >
                        {t('viewCode')}
                      </Button>
                    ) : (
                      <Group gap={6} className={classes.private}>
                        <IconLock size={15} />
                        {t('private')}
                      </Group>
                    )}
                  </Group>
                </Stack>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
