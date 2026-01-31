"use client";

import { ScrollReveal, StaggerChildren, StaggerItem } from "./motion/ScrollReveal";

const stats = [
    {
        value: "96%",
        label: "Improvement in DCM",
        context: "Of Taurine-deficient dogs showed echocardiographic improvement after targeted supplementation.",
        citation: "Kaplan et al. 2018 (PLoS ONE)",
        highlight: true,
    },
    {
        value: "21.1x",
        label: "Higher IVDD Risk",
        context: "Odds ratio for Intervertebral Disc Disease in French Bulldogs carrying the FGF4 retrogene.",
        citation: "Dog Aging Project 2024",
        highlight: false,
    },
    {
        value: "100%",
        label: "Efficacy of Oral B12",
        context: "Oral cobalamin proved equivalent to monthly injections for managing Intestinal Malabsorption (IGS).",
        citation: "Chang et al. 2022 (J Vet Intern Med)",
        highlight: true,
    },
    {
        value: "88%",
        label: "Skin Lesion Resolution",
        context: "Of Zinc-Responsive Dermatosis cases resolved within 3 weeks of therapeutic zinc supplementation.",
        citation: "Colombini & Dunstan 1997 (JAVMA)",
        highlight: false,
    },
    {
        value: "31.8%",
        label: "Weight Loss Success",
        context: "In POMC-affected dogs using a high-fiber genotype-specific protocol (vs 20% on standard diets).",
        citation: "German et al. 2009",
        highlight: false,
    },
];

export default function Evidence() {
    return (
        <section className="py-20 md:py-28">
            <div className="container-width section-padding">
                <ScrollReveal className="max-w-3xl mx-auto text-center mb-16">
                    <span className="eyebrow mb-4 block">The Research</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
                        Not claims.{" "}
                        <span className="text-teal">Evidence.</span>
                    </h2>
                </ScrollReveal>

                {/* Stats grid */}
                <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {stats.map((stat, index) => (
                        <StaggerItem key={index}>
                            <div
                                className={`rounded-2xl p-6 transition-all duration-300 hover:shadow-lg h-full ${stat.highlight
                                        ? "bg-teal text-white"
                                        : "bg-white border border-charcoal-100 shadow-sm"
                                    }`}
                            >
                                <div
                                    className={`text-4xl md:text-5xl font-display font-bold mb-2 ${stat.highlight ? "text-white" : "text-charcoal"
                                        }`}
                                >
                                    {stat.value}
                                </div>
                                <p
                                    className={`text-lg font-semibold mb-3 ${stat.highlight ? "text-white" : "text-charcoal"
                                        }`}
                                >
                                    {stat.label}
                                </p>
                                <p
                                    className={`text-sm leading-relaxed mb-4 ${stat.highlight ? "text-white/80" : "text-charcoal-600"
                                        }`}
                                >
                                    {stat.context}
                                </p>
                                <p
                                    className={`text-xs font-medium ${stat.highlight ? "text-white/60" : "text-charcoal-400"
                                        }`}
                                >
                                    {stat.citation}
                                </p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerChildren>

                {/* Source citation */}
                <ScrollReveal delay={0.3} className="mt-10 text-center">
                    <p className="text-sm text-charcoal-400 italic">
                        All protocols grounded in peer-reviewed veterinary research
                    </p>
                </ScrollReveal>
            </div>
        </section>
    );
}
