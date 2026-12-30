'use client';

// Client on purpose: TopBar finds its parts by component type, and a server component passes
// references it cannot recognize, so the bar renders empty. See docs/mcp-findings.md, 3.
import { LanguageSwitcher, Logo, TopBar, TopBarBrand, TopBarEnd } from '@stack-and-flow/ui';
import { home, type Locale } from '@/content/home';

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = home[locale];
  return (
    <TopBar label={copy.navigation} items={[]} initialBackground='solid'>
      <TopBarBrand>
        <Logo href={locale === 'es' ? '/' : '/en/'} label={copy.logo} />
      </TopBarBrand>
      <TopBarEnd>
        <LanguageSwitcher
          label={copy.language}
          items={[
            { href: '/', label: 'Español', lang: 'es', 'aria-current': locale === 'es' ? 'true' : undefined },
            { href: '/en/', label: 'English', lang: 'en', 'aria-current': locale === 'en' ? 'true' : undefined }
          ]}
        />
      </TopBarEnd>
    </TopBar>
  );
}
