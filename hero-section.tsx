'use client';

import { ArrowLeft, Globe, ShieldCheck, Sparkles, Wand2 } from 'lucide-react';
import { FormEvent } from 'react';

interface HeroSectionProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export function HeroSection({ value, onChange, onSubmit }: HeroSectionProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-glow" />
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-white/80 px-4 py-2 text-sm font-semibold text-primary-700 shadow-soft backdrop-blur">
            <Sparkles className="h-4 w-4" />
            تجربة عربية احترافية لإنشاء رموز QR
          </div>

          <h1 className="mt-6 text-4xl font-black leading-[1.25] text-slate-950 sm:text-5xl lg:text-6xl">
            حوّل أي رابط إلى QR Code احترافي خلال ثوانٍ
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            أنشئ رمز QR مخصص لأي رابط وقم بتنزيله بجودة عالية خلال لحظات، ضمن واجهة عربية عصرية تدعم RTL بالكامل وتمنحك تجربة سلسة على كل الأجهزة.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 glass-card premium-ring flex flex-col gap-3 p-3 shadow-soft sm:flex-row sm:items-center">
            <label htmlFor="hero-url" className="sr-only">
              أدخل رابط الموقع هنا
            </label>
            <div className="relative flex-1">
              <Globe className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                id="hero-url"
                type="url"
                inputMode="url"
                placeholder="أدخل رابط الموقع هنا"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="h-14 w-full rounded-2xl border border-slate-200 bg-white pr-12 pl-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-500 px-6 text-base font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              إنشاء الآن
              <ArrowLeft className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              إنشاء فوري وآمن
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm">
              <Wand2 className="h-4 w-4 text-primary-600" />
              تخصيص الألوان والحجم
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl animate-float">
          <div className="glass-card premium-ring relative overflow-hidden p-6 shadow-card sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 via-fuchsia-400 to-accent-500" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-500">معاينة المنتج</div>
                <div className="mt-1 text-xl font-bold text-slate-950">QR جاهز للتنزيل والمشاركة</div>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">Live</span>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_180px] sm:items-center">
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-slate-500">الرابط</div>
                  <div className="mt-2 truncate text-sm font-medium text-slate-700">
                    {value || 'https://your-brand.com/landing-page'}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs text-slate-500">الصيغة</div>
                    <div className="mt-2 font-bold text-slate-900">PNG / SVG</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs text-slate-500">الحالة</div>
                    <div className="mt-2 font-bold text-primary-700">جاهز فورًا</div>
                  </div>
                </div>
              </div>
              <div className="mx-auto rounded-[2rem] border border-white/80 bg-gradient-to-br from-slate-950 to-primary-700 p-4 shadow-soft">
                <div className="rounded-[1.5rem] bg-white p-4">
                  <div className="grid h-36 w-36 grid-cols-6 gap-1.5 rounded-2xl bg-white">
                    {Array.from({ length: 36 }).map((_, index) => (
                      <span
                        key={index}
                        className={`rounded-sm ${index % 2 === 0 || index % 5 === 0 ? 'bg-slate-950' : 'bg-primary-100'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
