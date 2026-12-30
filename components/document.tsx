import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@stack-and-flow/tokens/tokens.css';
import '@stack-and-flow/ui/styles.css';
import '@/app/styles.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { home, type Locale } from '@/content/home';

export function metadataFor(locale: Locale): Metadata {
  return { title: 'Stack and Flow', description: home[locale].description };
}

export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
