"use client";

import { ScrollReveal, StaggerChildren, StaggerItem } from "./motion/ScrollReveal";

const markers = [
  {
    name: "IVDD & Joint Risk",
    gene: "FGF4 Retrogene",
    risk: "Causes premature calcification of the nucleus pulposus (disc center), compromising spinal shock absorption.",
    protocol: "Hydrolyzed Collagen + Manganese to stimulate proteoglycan synthesis.",
  },
  {
    name: "Copper Hepatopathy",
    gene: "ATP7B Variant",
    risk: "Disables the ATPase pump responsible for excreting copper, leading to toxic liver accumulation.",
    protocol: "Zinc Acetate to create a 'metabolic blockade' against copper absorption.",
  },
  {
    name: "Atopic Dermatitis",
    gene: "SLAMF1 & VDR",
    risk: "Blunts the skin's response to Vitamin D and alters barrier lipid composition.",
    protocol: "Vitamin D3 saturation + Omega-3s to restore immune signaling.",
  },
  {
    name: "Appetite Dysregulation",
    gene: "POMC Deletion",
    risk: "Disrupts satiety signaling (beta-MSH), causing distinct obesity risk in Retrievers.",
    protocol: "High-fiber satiety complex (>60g/1000kcal) to mechanically induce fullness.",
  },
  {
    name: "DCM Risk",
    gene: "PDK4 / Metabolic",
    risk: "Impaired mitochondrial energy metabolism in cardiac tissue.",
    protocol: "Taurine + L-Carnitine to optimize fatty acid oxidation and contractility.",
  },
];

export default function Science() {
  return (
    <section id="science" className="py-20 md:py-28 bg-charcoal-50 scroll-mt-20">
      <div className="container-width section-padding">
        <ScrollReveal className="max-w-3xl mx-auto text-center mb-16">
          <span className="eyebrow mb-4 block">The Markers</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
            Genetic variants.{" "}
            <span className="text-teal">Proven interventions.</span>
          </h2>
          <p className="mt-4 text-lg text-charcoal-600">
            We only target markers where peer-reviewed research demonstrates
            measurable clinical benefit from supplementation.
          </p>
        </ScrollReveal>

        {/* Marker cards grid */}
        <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {markers.map((marker) => (
            <StaggerItem key={marker.name}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-charcoal-100 hover:shadow-md hover:border-teal/30 transition-all duration-300 group h-full">
                {/* Marker header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-50 to-teal-100/50 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-teal"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-charcoal-400 bg-charcoal-50 px-2 py-1 rounded font-mono">
                    {marker.gene}
                  </span>
                </div>

                {/* Marker name */}
                <h3 className="text-lg font-semibold text-charcoal mb-4 group-hover:text-teal transition-colors">
                  {marker.name}
                </h3>

                {/* Risk & protocol */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-warning/20 flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3 h-3 text-warning"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-charcoal-400 uppercase tracking-wide">
                        Mechanism
                      </span>
                      <p className="text-sm text-charcoal-600">{marker.risk}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-teal/20 flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3 h-3 text-teal"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-charcoal-400 uppercase tracking-wide">
                        Our Protocol
                      </span>
                      <p className="text-sm text-teal font-medium">
                        {marker.protocol}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Credibility line */}
        <ScrollReveal delay={0.3} className="mt-12 text-center">
          <p className="text-sm text-charcoal-500">
            Protocols developed from{" "}
            <strong className="text-charcoal">200+ peer-reviewed studies (2015-2025)</strong>
          </p>
        </ScrollReveal>

        {/* See all markers link */}
        <ScrollReveal delay={0.4} className="mt-6 text-center">
          <button className="text-teal font-medium text-sm hover:underline inline-flex items-center gap-1 group">
            See all genetic markers we analyze
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
