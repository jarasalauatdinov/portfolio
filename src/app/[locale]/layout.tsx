import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps
} from '@mantine/core';

import '@mantine/core/styles.css';
import '../globals.css';

import { theme } from '@/theme';
import { routing } from '@/i18n/routing';

const inter = Inter({ subsets: ['latin', 'cyrillic'], display: 'swap' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL('https://jaras.uz'),
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: '/',
      languages: {
        en: '/en',
        ru: '/ru',
        uz: '/uz',
        // kaa (Karakalpak, ISO 639-3) isn't in Next's typed tag union
        ['kaa' as string]: '/kaa'
      }
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: 'https://jaras.uz',
      siteName: 'Jaras Alauatdinov',
      type: 'website',
      images: ['/og-image.png']
    },
    icons: { icon: '/favicon.ico' }
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  if (!routing.locales.includes(locale as never)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript forceColorScheme="dark" />
      </head>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <MantineProvider theme={theme} forceColorScheme="dark">
            {children}
          </MantineProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
