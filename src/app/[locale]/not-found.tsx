'use client';

import { Button, Container, Stack, Text, Title } from '@mantine/core';

import { Link } from '@/i18n/navigation';

export default function NotFound() {
  return (
    <Container size="sm" py={160}>
      <Stack align="center" gap="md">
        <Title order={1} style={{ fontSize: 72 }}>
          404
        </Title>
        <Text c="dimmed">This page could not be found.</Text>
        <Button component={Link} href="/" mt="sm">
          Go home
        </Button>
      </Stack>
    </Container>
  );
}
