"use client";

import { motion } from "framer-motion";
import { DNAHelix } from "./motion/DNAHelix";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
      {/* DNA helix background animation */}
      <DNAHelix />

      <div className="container-width section-padding relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="eyebrow mb-6"
          >
            DNA-Powered Nutrition
          </motion.p>

          {/* Headline - massive, Satoshi 900 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-display-xl text-charcoal tracking-tight text-balance"
          >
            Supplements written
            <br />
            in their{" "}
            <span className="relative inline-block">
              <span className="relative z-10">DNA</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute bottom-2 left-0 w-full h-3 bg-teal/20 -z-0 origin-left"
              />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-lg md:text-xl text-charcoal-600 leading-relaxed max-w-2xl mx-auto"
          >
            We analyze your dog&apos;s genetic markers and create a personalized
            supplement protocol targeting their specific health risks.{" "}
            <span className="text-charcoal font-medium">No more guessing.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#waitlist" className="btn-primary">
              Join the Waitlist
            </a>
            <a href="#how-it-works" className="btn-ghost group">
              See how it works
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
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
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 pt-8 border-t border-charcoal-100"
          >
            <p className="text-sm text-charcoal-500">
              Join{" "}
              <span className="font-semibold text-charcoal">2,000+</span>{" "}
              dog owners on the waitlist
              {/* [PLACEHOLDER] Update with real number */}
            </p>
          </motion.div>
        </div>

        {/* Visual element - DNA helix abstraction */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-charcoal-100 shadow-lg">
            {/* Three example cards showing the process */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Card 1: DNA Input */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="bg-white/90 backdrop-blur-sm rounded-lg p-5 shadow-sm border border-charcoal-100"
              >
                <div className="w-10 h-10 bg-teal/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-xs uppercase tracking-eyebrow text-charcoal-400 mb-1">Input</p>
                <p className="font-display font-semibold text-charcoal">Embark Results</p>
                <p className="text-sm text-charcoal-500 mt-1">Uploaded</p>
              </motion.div>

              {/* Card 2: Markers Found */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                className="bg-white/90 backdrop-blur-sm rounded-lg p-5 shadow-sm border border-charcoal-100"
              >
                <div className="w-10 h-10 bg-teal/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <p className="text-xs uppercase tracking-eyebrow text-charcoal-400 mb-1">Analysis</p>
                <p className="font-display font-semibold text-charcoal">3 Markers Found</p>
                <p className="text-sm text-charcoal-500 mt-1">DCM, POMC, MDR1</p>
              </motion.div>

              {/* Card 3: Protocol */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="bg-white/90 backdrop-blur-sm rounded-lg p-5 shadow-md border border-teal/30 border-2"
              >
                <div className="w-10 h-10 bg-teal rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs uppercase tracking-eyebrow text-teal mb-1">Output</p>
                <p className="font-display font-semibold text-charcoal">Custom Protocol</p>
                <p className="text-sm text-charcoal-500 mt-1">Taurine + L-carnitine + Fiber</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
