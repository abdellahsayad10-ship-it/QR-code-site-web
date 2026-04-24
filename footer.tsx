import { Facebook, Instagram, Linkedin, Mail, ShieldCheck, Twitter } from 'lucide-react';

const quickLinks = [
  { label: 'الأداة', href: '#generator' },
  { label: 'المزايا', href: '#features' },
  { label: 'الاستخدامات', href: '#use-cases' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
];

const legalLinks = [
  { label: 'سياسة الخصوصية', href: '#' },
  { label: 'الشروط والأحكام', href: '#' },
  { label: 'تواصل معنا', href: 'mailto:hello@example.com' },
];

const socialLinks = [
  { icon: Twitter, href: '#', label: 'X' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/70 backdrop-blur-xl">
      <div className="container py-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr_.8fr]">
          <div>
            <div className="text-2xl font-black text-slate-950">رمزك</div>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              منصة عربية حديثة لتحويل الروابط إلى QR Codes احترافية بسرعة، مع تخصيص مرن وتجربة استخدام جاهزة للإطلاق.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              جاهز للتطوير والتوسع مستقبلًا
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-slate-500">روابط سريعة</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-primary-700">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-slate-500">المعلومات</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="inline-flex items-center gap-2 transition hover:text-primary-700">
                    {link.label === 'تواصل معنا' ? <Mail className="h-4 w-4" /> : null}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:-translate-y-0.5 hover:border-primary-200 hover:text-primary-700"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} رمزك. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
