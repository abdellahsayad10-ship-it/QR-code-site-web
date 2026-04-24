import { useCases } from '@/lib/constants';
import { SectionHeading } from '@/components/shared/section-heading';

export function UseCasesSection() {
  return (
    <section id="use-cases" className="section-shell">
      <SectionHeading
        eyebrow="حالات استخدام"
        title="استخدم QR Code في سيناريوهات عملية تنمّي حضورك"
        description="سواء كنت تدير مشروعًا صغيرًا أو حملة كبيرة، يمكنك تحويل أي رابط إلى نقطة وصول سهلة وسريعة للعميل أو الفريق أو الجمهور."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {useCases.map(({ icon: Icon, title, description }) => (
          <article key={title} className="glass-card premium-ring p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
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
