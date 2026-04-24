import { HomePageClient } from '@/components/sections/home-page-client';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'رمزك - مولّد QR عربي',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  inLanguage: 'ar',
  description:
    'مولّد QR Code عربي لإنشاء رموز QR مخصصة للروابط مع تخصيص الألوان والحجم والتنزيل بصيغ عالية الجودة.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HomePageClient />
    </>
  );
}
