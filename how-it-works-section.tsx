import { CheckCircle2, Palette, QrCode, UploadCloud } from 'lucide-react';
import { SectionHeading } from '@/components/shared/section-heading';

const steps = [
  {
    icon: UploadCloud,
    title: 'أدخل الرابط',
    description: 'اكتب الرابط المطلوب وسنقوم بالتحقق منه وتنسيقه تلقائيًا عند الحاجة.',
  },
  {
    icon: Palette,
    title: 'خصّص الشكل',
    description: 'اختر الألوان المناسبة لعلامتك وحدد حجم الرمز ومستوى التصحيح.',
  },
  {
    icon: QrCode,
    title: 'أنشئ الرمز',
    description: 'احصل على معاينة فورية دون أي إعادة تحميل أو خطوات معقدة.',
  },
  {
    icon: CheckCircle2,
    title: 'حمّله وشاركه',
    description: 'نزّل الرمز بصيغة PNG أو SVG ثم استخدمه في الويب أو المطبوعات.',
  },
] as const;

export function HowItWorksSection() {
  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="كيف تعمل"
        title="أربع خطوات بسيطة للوصول إلى QR احترافي"
        description="تجربة واضحة وسريعة مصممة لتأخذك من الرابط إلى رمز قابل للمشاركة خلال أقل وقت ممكن."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-4">
        {steps.map(({ icon: Icon, title, description }, index) => (
          <article key={title} className="glass-card premium-ring relative p-6">
            <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-sm font-extrabold text-primary-700">
              {index + 1}
            </span>
            <div className="mt-12 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-soft">
              <Icon className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
