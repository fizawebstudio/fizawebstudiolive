import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '@/data';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section id="faq" className="relative py-20 lg:py-25 bg-[#fcf9f1]">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Frequently Asked <span className="text-accent-500">Questions</span></>}
          description="Find answers to your questions about my web development services, website redesigns, eCommerce solutions, and ongoing website maintenance."
        />

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openId === faq.id}
              onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
              index={i}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function FAQItem({
  faq,
  isOpen,
  onToggle,
  index,
}: {
  faq: typeof faqs[0];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const { ref, visible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen ? 'border-accent-500/20 shadow-md' : 'border-ink-100'
      } ${visible ? 'animate-fade-up' : 'opacity-0'}`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${faq.id}`}
      >
        <span className={`font-display font-semibold text-base transition-colors ${
          isOpen ? 'text-accent-500' : 'text-ink-900'
        }`}>
          {faq.question}
        </span>
        <span className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-accent-500 text-white' : 'bg-ink-100 text-ink-500'
        }`}>
          {isOpen ? <Minus size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
        </span>
      </button>
      <div
        id={`faq-answer-${faq.id}`}
        aria-hidden={!isOpen}
        className={`overflow-hidden transition-all duration-400 ${
          isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="px-5 pb-5 text-sm text-ink-500 leading-relaxed">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}
