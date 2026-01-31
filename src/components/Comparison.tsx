const features = [
  { name: "DNA testing", generic: false, embark: true, us: true },
  { name: "Identifies genetic risks", generic: false, embark: true, us: true },
  { name: "Custom supplement protocol", generic: false, embark: false, us: true },
  { name: "Research-backed dosages", generic: false, embark: false, us: true },
  { name: "Adjusts for your dog's markers", generic: false, embark: false, us: true },
];

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-teal"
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
  );
}

function XIcon() {
  return (
    <svg
      className="w-5 h-5 text-charcoal-300"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

export default function Comparison() {
  return (
    <section className="py-20 md:py-28 bg-charcoal-50">
      <div className="container-width section-padding">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="eyebrow mb-4 block">The Difference</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
            What &ldquo;personalized&rdquo; actually means
          </h2>
        </div>

        {/* Comparison table */}
        <div className="max-w-4xl mx-auto">
          {/* Desktop table */}
          <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-charcoal-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-charcoal-100">
                  <th className="text-left p-6 font-semibold text-charcoal">
                    Feature
                  </th>
                  <th className="p-6 text-center">
                    <span className="text-charcoal-500 font-medium text-sm">
                      Generic Supplements
                    </span>
                  </th>
                  <th className="p-6 text-center">
                    <span className="text-charcoal-500 font-medium text-sm">
                      Embark / Wisdom
                    </span>
                  </th>
                  <th className="p-6 text-center bg-teal/10">
                    <span className="text-charcoal font-semibold">
                      The Dog Formula
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr
                    key={feature.name}
                    className={
                      index < features.length - 1
                        ? "border-b border-charcoal-50"
                        : ""
                    }
                  >
                    <td className="p-6 text-charcoal-700">{feature.name}</td>
                    <td className="p-6 text-center">
                      <div className="flex justify-center">
                        {feature.generic ? <CheckIcon /> : <XIcon />}
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      <div className="flex justify-center">
                        {feature.embark ? <CheckIcon /> : <XIcon />}
                      </div>
                    </td>
                    <td className="p-6 text-center bg-teal/10">
                      <div className="flex justify-center">
                        {feature.us ? <CheckIcon /> : <XIcon />}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-4">
            {/* The Dog Formula card - highlighted */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-teal">
              <h3 className="font-semibold text-charcoal mb-4 flex items-center gap-2">
                <span className="w-3 h-3 bg-teal rounded-full" />
                The Dog Formula
              </h3>
              <ul className="space-y-3">
                {features.map((feature) => (
                  <li key={feature.name} className="flex items-center gap-3">
                    {feature.us ? <CheckIcon /> : <XIcon />}
                    <span className="text-sm text-charcoal-700">
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other companies */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-charcoal-100">
                <h3 className="font-medium text-charcoal-600 text-sm mb-3">
                  Generic Supplements
                </h3>
                <ul className="space-y-2">
                  {features.map((feature) => (
                    <li key={feature.name} className="flex items-center gap-2">
                      {feature.generic ? <CheckIcon /> : <XIcon />}
                      <span className="text-xs text-charcoal-500 line-clamp-1">
                        {feature.name.split(",")[0]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-charcoal-100">
                <h3 className="font-medium text-charcoal-600 text-sm mb-3">
                  Embark / Wisdom
                </h3>
                <ul className="space-y-2">
                  {features.map((feature) => (
                    <li key={feature.name} className="flex items-center gap-2">
                      {feature.embark ? <CheckIcon /> : <XIcon />}
                      <span className="text-xs text-charcoal-500 line-clamp-1">
                        {feature.name.split(",")[0]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Note */}
        <p className="mt-8 text-center text-sm text-charcoal-500 max-w-xl mx-auto">
          DNA testing companies identify risks. We bridge the gap with targeted
          supplement protocols.
        </p>
      </div>
    </section>
  );
}
