const testimonials = [
  {
    quote:
      "I got Cooper's Embark results two years ago. It said he had copper toxicosis risk. I've been giving him random supplements ever since. This is what I've been waiting for.",
    name: "Sarah K.",
    role: "Labrador owner",
  },
  {
    quote:
      "As a vet, I'm impressed by the evidence base. These aren't random supplements—they're targeted interventions matched to genetic variants.",
    name: "Dr. Jennifer L.",
    role: "DVM",
  },
  {
    quote:
      "I have Wisdom Panel results for both my dogs. The fact that I can just upload them and get real recommendations? Finally.",
    name: "Michael T.",
    role: "Golden Retriever owner",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-width section-padding">
        <div className="text-center mb-12">
          <span className="eyebrow mb-4 block">Early Believers</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
            Why they&apos;re waiting
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border border-charcoal-100 flex flex-col hover:shadow-md hover:border-teal/30 transition-all duration-300"
            >
              {/* Quote mark */}
              <div className="mb-4">
                <svg
                  className="w-10 h-10 text-teal/30"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote text */}
              <p className="text-charcoal-700 leading-relaxed flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author info */}
              <div className="mt-6 pt-6 border-t border-charcoal-100 flex items-center gap-4">
                {/* Avatar placeholder */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal/20 to-teal-100 flex items-center justify-center">
                  <span className="text-teal font-semibold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-charcoal">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-charcoal-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
