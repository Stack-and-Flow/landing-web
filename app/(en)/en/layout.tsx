import type { ReactNode } from 'react';
import { Document, metadataFor } from '@/components/document';

export const metadata = metadataFor('en');

export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale='en'>{children}</Document>;
}
