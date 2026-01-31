"use client";

import { ScrollReveal, StaggerChildren, StaggerItem } from "./motion/ScrollReveal";

export default function Problem() {
  return (
    <section className="py-20 md:py-28 bg-charcoal-50">
      <div className="container-width section-padding">
        <ScrollReveal className="max-w-3xl mx-auto text-center mb-16">
          <span className="eyebrow mb-4 block">The Gap</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
            7 million dogs tested.{" "}
            <span className="text-charcoal-400">Zero personalized protocols.</span>
          </h2>
        </ScrollReveal>

        {/* Content blocks */}
        <div className="max-w-3xl mx-auto space-y-6 text-lg text-charcoal-600 leading-relaxed">
          <ScrollReveal delay={0.1}>
            <p>
              DNA testing companies like Embark and Wisdom Panel have genotyped millions of dogs.
              Owners receive detailed reports showing genetic health risks—copper toxicosis,
              cardiac variants, inflammatory markers.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-2xl font-display font-bold text-charcoal text-center py-4">
              Then nothing.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p>
              No supplement recommendations. No dosage protocols. No actionable next steps.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <p>
              Your dog&apos;s DNA report sits in a drawer while you buy the same generic
              supplements as everyone else.
            </p>
          </ScrollReveal>
        </div>

        {/* Stat cards */}
        <StaggerChildren className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <StaggerItem>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-charcoal-100 text-center hover:shadow-md transition-shadow">
              <div className="text-4xl font-display font-bold text-teal mb-2">7M+</div>
              <p className="text-sm text-charcoal-600">Dogs DNA tested</p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-charcoal-100 text-center hover:shadow-md transition-shadow">
              <div className="text-4xl font-display font-bold text-warning mb-2">0</div>
              <p className="text-sm text-charcoal-600">Custom supplement protocols</p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-charcoal-100 text-center hover:shadow-md transition-shadow">
              <div className="text-4xl font-display font-bold text-charcoal mb-2">∞</div>
              <p className="text-sm text-charcoal-600">Generic &ldquo;one-size-fits-all&rdquo; products</p>
            </div>
          </StaggerItem>
        </StaggerChildren>
      </div>
    </section>
  );
}
