'use client';

import { createTheme, MantineColorsTuple, rem } from '@mantine/core';

// Cool-blue accent (#6E8CFF). Swap this tuple to change the single accent color.
const accent: MantineColorsTuple = [
  '#eef2ff',
  '#dde3fb',
  '#b8c4f2',
  '#90a3ea',
  '#6e8cff',
  '#5a78f0',
  '#4d6cec',
  '#3d59d2',
  '#344ebd',
  '#2843a8'
];

// Custom dark surface scale → maps to var(--mantine-color-dark-*)
const dark: MantineColorsTuple = [
  '#C9CAD1',
  '#9598A1', // text muted
  '#6E7078',
  '#4A4C52',
  '#34353A',
  '#26272B', // border
  '#1B1C1F',
  '#141518', // surface / cards
  '#0F1011',
  '#0A0A0B' // background
];

export const theme = createTheme({
  primaryColor: 'accent',
  primaryShade: 4,
  colors: { accent, dark },
  fontFamily:
    'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
  headings: {
    fontFamily: 'Inter, sans-serif',
    fontWeight: '700'
  },
  defaultRadius: 'md',
  radius: {
    md: rem(12),
    lg: rem(16)
  },
  white: '#ECECEE',
  black: '#0A0A0B'
});
