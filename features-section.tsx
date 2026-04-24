import { features } from '@/lib/constants';
import { SectionHeading } from '@/components/shared/section-heading';

export function FeaturesSection() {
  return (
    <section id="features" className="section-shell">
      <SectionHeading
        eyebrow="لماذا هذه الأداة"
        title="مزايا مصممة لتمنحك تجربة SaaS احترافية"
        description="من الواجهة السريعة إلى التنزيل عالي الجودة، تم بناء كل جزء لتقديم تجربة عربية حديثة يمكن الاعتماد عليها في الأعمال والتسويق والاستخدام اليومي."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {features.map(({ icon: Icon, title, description }) => (
          <article key={title} className="glass-card premium-ring group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-blue-50 text-primary-700 transition group-hover:scale-110">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
