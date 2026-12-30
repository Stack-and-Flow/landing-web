import { Button, Hero, LogoBurst, SectionShell } from '@stack-and-flow/ui';
import { SiteHeader } from '@/components/site-header';
import { home, type Locale } from '@/content/home';

export function HomePage({ locale }: { locale: Locale }) {
  const copy = home[locale];
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <SectionShell register='pro' aria-label={copy.intro}>
          <Hero
            title={copy.title}
            level={1}
            titleVariant='show'
            eyebrow={copy.eyebrow}
            lede={copy.description}
            media={<LogoBurst />}
          >
            <Button asChild={true} size='lg'>
              <a href='https://github.com/Stack-and-Flow/design-system/tree/next'>{copy.primary}</a>
            </Button>
            <Button asChild={true} size='lg' variant='secondary'>
              <a href='https://github.com/Stack-and-Flow/landing-web'>{copy.secondary}</a>
            </Button>
          </Hero>
        </SectionShell>
      </main>
    </>
  );
}
