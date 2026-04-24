import { SectionHeading } from '@/components/shared/section-heading';
import { faqs } from '@/lib/constants';
import { FaqItem } from '@/components/ui/faq-item';

export function FAQSection() {
  return (
    <section id="faq" className="section-shell">
      <SectionHeading
        eyebrow="الأسئلة الشائعة"
        title="إجابات مختصرة لكل ما تحتاج معرفته قبل البدء"
        description="جمعنا أكثر الأسئلة تكرارًا لتكون الصورة واضحة أمامك حول التخصيص والتنزيل والاستخدام العملي للرمز."
      />

      <div className="mx-auto mt-12 grid max-w-4xl gap-4">
        {faqs.map((faq) => (
          <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
}
