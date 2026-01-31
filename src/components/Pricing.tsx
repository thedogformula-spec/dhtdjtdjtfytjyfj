const includedFeatures = [
  "Personalized supplement stack based on genetics",
  "Exact dosages backed by research",
  "Free shipping",
  "Protocol adjustments as your dog ages",
  "Direct access to our team",
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 scroll-mt-20">
      <div className="container-width section-padding">
        <div className="text-center mb-12">
          <span className="eyebrow mb-4 block">Simple Pricing</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
            Transparent. No hidden fees.
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {/* DNA Kit + Protocol */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-charcoal-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal/10 rounded-xl flex items-center justify-center">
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
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-charcoal">
                    DNA Kit + Protocol
                  </h3>
                  <p className="text-sm text-charcoal-500">Need a DNA test</p>
                </div>
              </div>

              <div className="mb-2">
                <span className="text-4xl font-bold text-charcoal">$149</span>
                <span className="text-charcoal-500 ml-2">one-time</span>
              </div>
              <p className="text-sm text-charcoal-500 mb-6">
                Results + personalized protocol in 2-3 weeks
              </p>

              <div className="p-4 bg-charcoal-50 rounded-xl mb-6">
                <p className="text-sm text-charcoal-600">
                  <span className="font-medium">Then:</span> Monthly supplements starting at{" "}
                  <span className="font-semibold text-charcoal">$49/month</span>
                </p>
              </div>

              <a href="#waitlist" className="btn-secondary w-full text-center">
                Join Waitlist
              </a>
            </div>

            {/* Already Have DNA */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-teal relative overflow-hidden">
              {/* Popular badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-teal text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal/20 rounded-xl flex items-center justify-center">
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
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-charcoal">
                    Already Have DNA Results?
                  </h3>
                  <p className="text-sm text-charcoal-500">Upload for free</p>
                </div>
              </div>

              <div className="mb-2">
                <span className="text-4xl font-bold text-teal">FREE</span>
                <span className="text-charcoal-500 ml-2">to upload</span>
              </div>
              <p className="text-sm text-charcoal-500 mb-6">
                Get your personalized protocol within 48 hours
              </p>

              <div className="p-4 bg-teal/10 rounded-xl mb-6">
                <p className="text-sm text-charcoal-600">
                  <span className="font-medium">Then:</span> Monthly supplements starting at{" "}
                  <span className="font-semibold text-charcoal">$49/month</span>
                </p>
              </div>

              <a href="#waitlist" className="btn-primary w-full text-center">
                Join Waitlist
              </a>

              <p className="text-xs text-charcoal-500 text-center mt-4">
                Works with Embark & Wisdom Panel
              </p>
            </div>
          </div>

          {/* What's included */}
          <div className="mt-12 bg-white rounded-2xl p-8 shadow-sm border border-charcoal-100">
            <h3 className="text-xl font-semibold text-charcoal mb-6 text-center">
              What&apos;s included
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {includedFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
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
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-sm text-charcoal-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Trust note */}
          <p className="mt-8 text-center text-charcoal-600">
            <strong className="text-charcoal">100% satisfaction guarantee.</strong>{" "}
            If your dog doesn&apos;t thrive, we&apos;ll make it right.
          </p>
        </div>
      </div>
    </section>
  );
}
