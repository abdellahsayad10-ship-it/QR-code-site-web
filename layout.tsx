import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: 'مولّد QR عربي | حوّل أي رابط إلى QR Code احترافي',
  description:
    'أنشئ QR Code احترافي لأي رابط خلال ثوانٍ مع تخصيص الألوان والحجم والتنزيل بصيغة PNG أو SVG ضمن تجربة عربية RTL حديثة.',
  keywords: [
    'QR Code',
    'مولد QR',
    'رمز QR',
    'Arabic QR generator',
    'إنشاء QR للروابط',
    'تحميل QR PNG SVG',
  ],
  openGraph: {
    title: 'مولّد QR عربي | حوّل أي رابط إلى QR Code احترافي',
    description:
      'أنشئ QR Code مخصص لأي رابط، خصّص ألوانه، نزّله بجودة عالية، وشاركه بسهولة عبر واجهة عربية احترافية.',
    type: 'website',
    locale: 'ar_AR',
    url: 'https://example.com',
    siteName: 'QR SaaS Arabic',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مولّد QR عربي | حوّل أي رابط إلى QR Code احترافي',
    description:
      'أنشئ QR Code مخصص لأي رابط، وخصّصه ثم نزّله بصيغ عالية الجودة عبر تجربة عربية RTL عصرية.',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={cairo.className}>
        {children}
        <Toaster
          position="top-center"
          richColors
          theme="light"
          dir="rtl"
          toastOptions={{
            classNames: {
              toast: 'font-sans rounded-2xl',
              title: 'text-sm',
            },
          }}
        />
      </body>
    </html>
  );
}
