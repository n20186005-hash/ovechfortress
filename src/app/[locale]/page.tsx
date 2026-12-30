import { mapSlug, lang, copy } from '@/data/provadia-map';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import FAQSection from '@/components/FAQSection';
import NearbyGuides from '@/components/NearbyGuides';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import type { Locale } from '@/data/attraction';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = 'https://ovechfortress.com';
  return {
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        'zh': `${baseUrl}/zh`,
        'en': `${baseUrl}/en`,
        'bg': `${baseUrl}/bg`,
        'x-default': `${baseUrl}/bg`,
      },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd locale={locale as Locale} />
      <Header />
      <main>
        <Hero />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <div className="max-w-4xl mx-auto px-4 py-6">
          <a className="block p-4 rounded-xl border underline font-semibold text-center" href={'/' + locale + '/explore/' + mapSlug}>
            {copy[0][lang[locale as Locale]]}
          </a>
        </div>
        <NearbyGuides locale={locale as Locale} limit={6} />
        <Gallery />
        <Reviews />
        <FAQSection />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
