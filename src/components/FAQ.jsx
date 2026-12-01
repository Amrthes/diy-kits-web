import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';

const FAQ_ITEMS = [
  {
    q: 'What is Behind Robotics?',
    a: 'Behind Robotics creates hands-on STEM DIY robot kits and modular hardware experiences that make engineering tangible, playful and easy to explore at home or in classrooms.',
  },
  {
    q: 'Who are these kits designed for?',
    a: 'They are designed for curious young makers, parents building alongside their kids, hobbyists, and school STEM clubs looking for engaging mechanical and electronics projects.',
  },
  {
    q: 'What age group can use the kits?',
    a: 'Our kits are designed for young makers aged 8+! Younger builders can also enjoy assembling them with a parent or mentor.',
  },
  {
    q: 'Do the kits require programming?',
    a: 'No programming is needed to get started. Each kit focuses on hands-on assembly, motion and mechanisms right out of the box.',
  },
  {
    q: 'What is included in each kit?',
    a: 'Each kit comes with the mechanical parts, motors or hardware needed for the build. Exact kit contents will be confirmed at launch.',
  },
  {
    q: 'Is a build guide available?',
    a: 'Yes! Step-by-step build guides and video walkthroughs are being prepared in our Build Guide Center so every maker can follow along with confidence.',
  },
  {
    q: 'Are the kits reusable?',
    a: 'Yes — especially the Block Robotics Kit, which is built as a modular, reusable hardware playground so you can connect, experiment and rebuild new ideas.',
  },
  {
    q: 'How can I pre-order?',
    a: 'You can reserve your build right here using the Pre-order form above, add kits to your Build Bench, or message us directly on WhatsApp at 9344262677. No payment is required today.',
  },
  {
    q: 'How do I contact Behind Robotics?',
    a: 'Reach us anytime on WhatsApp at 9344262677 or email us at pugalzechariah05@gmail.com.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="bg-[#FFF8EE] py-16 sm:py-24"
    >
      <Reveal className="mx-auto max-w-[720px] px-4 sm:px-6">
        <div className="mb-10 text-center">
          <p className="font-display text-xs font-semibold tracking-[0.16em] text-[#FF5A0A] uppercase">
            QUESTIONS, ANSWERED
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl"
          >
            Curious minds ask good questions
            <span className="text-[#FF5A0A]">.</span>
          </h2>
        </div>

        <div className="divide-y divide-[#101828]/8 overflow-hidden rounded-3xl border border-[#101828]/8 bg-white shadow-sm">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.q}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FFF8EE]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5A0A]"
                >
                  <span className="font-display text-base font-bold text-[#101828]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#FF5A0A] transition-transform duration-300 ease-out ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-[#475467]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
