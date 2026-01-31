"use client";

import { useState } from "react";

const faqCategories = [
  {
    title: "How It Works",
    questions: [
      {
        q: "How is this different from other dog supplements?",
        a: "Most supplements are one-size-fits-all. We analyze your dog's DNA to identify specific genetic variants with proven nutritional interventions. A Labrador with copper toxicosis genes gets zinc acetate—not generic multivitamins.",
      },
      {
        q: "What if I already have Embark or Wisdom Panel results?",
        a: "Perfect! Upload your existing DNA results for free—no need to buy our kit. We'll extract the relevant genetic markers and create your dog's personalized supplement protocol within 48 hours.",
      },
      {
        q: "How long does the whole process take?",
        a: "If uploading existing results: your protocol is ready in 48 hours. If using our DNA kit: allow 2-3 weeks for testing, then your protocol is ready within 48 hours of receiving results.",
      },
      {
        q: "What form do the supplements come in?",
        a: "Our supplements come as easy-to-administer powders or soft chews, depending on your dog's protocol. Each shipment includes exact dosages and instructions for your dog's specific needs.",
      },
    ],
  },
  {
    title: "The Science",
    questions: [
      {
        q: "What genetic markers do you test for?",
        a: "We analyze 15 markers with direct nutritional implications: copper toxicosis (ATP7B), DCM variants, cobalamin malabsorption (CUBN/AMN), obesity genes (POMC), atopic dermatitis (SLAMF1), IVDD risk (FGF4), and more. These aren't ancestry markers—they're health-relevant genes that affect what supplements your dog needs.",
      },
      {
        q: "What if my dog has no genetic risks?",
        a: "Great news! We'll still create an optimized supplement protocol based on their breed characteristics and age. Think of it as confirming they're getting exactly what they need—and not taking anything unnecessary.",
      },
      {
        q: "Who develops the protocols?",
        a: "Our protocols are developed by veterinary nutritionists in partnership with canine geneticists, based on 200+ peer-reviewed studies (2015-2025). Every protocol is reviewed before delivery.",
      },
      {
        q: "Is this backed by research?",
        a: "Yes. Every intervention we recommend has published evidence. For example: taurine + L-carnitine for DCM variants (96% improvement rate), zinc acetate for copper toxicosis, B12 for cobalamin malabsorption. We only target markers where research demonstrates measurable clinical benefit.",
      },
    ],
  },
  {
    title: "Supplements",
    questions: [
      {
        q: "What's included in my supplement protocol?",
        a: "It depends on your dog's genetics. Each protocol includes specific supplements with exact dosages—like taurine 500mg twice daily for DCM risk, or zinc acetate 5mg/kg for copper issues. No generic multivitamins.",
      },
      {
        q: "How are the supplements shipped?",
        a: "Supplements ship monthly in eco-friendly packaging. Each shipment includes a 30-day supply with clear dosing instructions. Free shipping on all orders.",
      },
      {
        q: "Can I give these with my dog's current food?",
        a: "Absolutely. Our supplements are designed to complement any diet—kibble, fresh, raw, or homemade. They target genetic gaps that food alone can't address.",
      },
    ],
  },
  {
    title: "Ordering",
    questions: [
      {
        q: "How much does it cost?",
        a: "DNA kit: $149 one-time (or free upload of existing Embark/Wisdom results). Monthly supplements start at $49/month depending on your dog's protocol complexity.",
      },
      {
        q: "Can I cancel or pause anytime?",
        a: "Absolutely. No contracts, no commitments. Pause, skip, or cancel from your account dashboard anytime before your next shipment date.",
      },
      {
        q: "What if my dog doesn't respond to the supplements?",
        a: "We offer a 100% satisfaction guarantee. If you don't see improvement after 90 days, contact us—we'll adjust the protocol or provide a full refund.",
      },
      {
        q: "Do you ship internationally?",
        a: "Currently we ship to all 50 US states. International shipping coming soon—join the waitlist to be notified.",
      },
    ],
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b border-charcoal-100 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-charcoal group-hover:text-teal transition-colors pr-4">
          {question}
        </span>
        <span
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${isOpen ? "bg-teal rotate-180" : "bg-charcoal-100"
            }`}
        >
          <svg
            className={`w-4 h-4 ${isOpen ? "text-white" : "text-charcoal-500"}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-5" : "max-h-0"
          }`}
      >
        <p className="text-charcoal-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <section id="faq" className="py-20 md:py-28 scroll-mt-20">
      <div className="container-width section-padding">
        <div className="text-center mb-12">
          <span className="eyebrow mb-4 block">Questions</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
            Got questions?
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqCategories.map((category, categoryIndex) => (
            <div key={category.title} className="mb-8">
              <h3 className="text-sm font-semibold text-teal uppercase tracking-wider mb-4">
                {category.title}
              </h3>
              <div className="bg-white rounded-2xl px-6 shadow-sm border border-charcoal-100">
                {category.questions.map((item, questionIndex) => (
                  <FAQItem
                    key={questionIndex}
                    question={item.q}
                    answer={item.a}
                    isOpen={!!openItems[`${categoryIndex}-${questionIndex}`]}
                    onClick={() => toggleItem(categoryIndex, questionIndex)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
