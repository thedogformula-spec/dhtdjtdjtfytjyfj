"use client";

import { ScrollReveal, StaggerChildren, StaggerItem } from "./motion/ScrollReveal";

const steps = [
  {
    number: "01",
    title: "Share Your Dog's DNA",
    description:
      "Already have Embark or Wisdom Panel results? Upload them free. Don't have results? Order our at-home DNA kit ($149).",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "We Analyze 15 Markers",
    description:
      "Our system identifies genetic variants with proven nutritional interventions—copper metabolism, cardiac health, inflammation, joint integrity, and more.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Get Your Custom Protocol",
    description:
      "Receive a personalized supplement stack with exact dosages. Based on peer-reviewed research, not marketing claims. Delivered monthly, adjusted as needed.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 scroll-mt-20">
      <div className="container-width section-padding">
        <ScrollReveal className="text-center mb-16">
          <span className="eyebrow mb-4 block">The Process</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
            From DNA to protocol in 3 steps
          </h2>
        </ScrollReveal>

        {/* Steps grid */}
        <StaggerChildren className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <StaggerItem key={step.number}>
              <div className="relative group h-full">
                {/* Connector line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-charcoal-100">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-charcoal-200 rounded-full" />
                  </div>
                )}

                <div className="relative bg-white rounded-2xl p-6 shadow-sm border border-charcoal-100 hover:border-teal/30 hover:shadow-md transition-all duration-300 h-full">
                  {/* Step number */}
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 bg-teal/10 text-teal">
                    {step.icon}
                  </div>

                  {/* Number badge */}
                  <span className="absolute top-6 right-6 text-4xl font-bold text-charcoal-100 group-hover:text-teal/30 transition-colors">
                    {step.number}
                  </span>

                  <h3 className="text-xl font-semibold text-charcoal mb-3">
                    {step.title}
                  </h3>
                  <p className="text-charcoal-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* CTA */}
        <ScrollReveal delay={0.3} className="mt-12 text-center">
          <a href="#waitlist" className="btn-primary">
            Join the Waitlist
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
