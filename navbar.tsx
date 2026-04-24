import { QrCode, Sparkles } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-slate-50/85 backdrop-blur-xl">
      <div className="container flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-soft">
            <QrCode className="h-5 w-5" />
          </span>
          <div>
            <div className="text-base font-extrabold text-slate-950">رمزك</div>
            <div className="text-xs text-slate-500">QR SaaS Arabic</div>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#generator" className="transition hover:text-primary-700">الأداة</a>
          <a href="#features" className="transition hover:text-primary-700">المزايا</a>
          <a href="#use-cases" className="transition hover:text-primary-700">الاستخدامات</a>
          <a href="#faq" className="transition hover:text-primary-700">الأسئلة الشائعة</a>
        </nav>

        <a
          href="#generator"
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        >
          ابدأ الآن
          <Sparkles className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}
