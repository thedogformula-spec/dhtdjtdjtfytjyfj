const plans = [
  {
    name: "Free",
    price: "$0",
    description: "For individuals getting started",
    features: ["1 project", "Basic support", "1GB storage"],
  },
  {
    name: "Pro",
    price: "$19",
    description: "For growing teams",
    features: ["Unlimited projects", "Priority support", "50GB storage", "API access"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations",
    features: ["Everything in Pro", "Dedicated support", "Unlimited storage", "Custom integrations"],
  },
];

export default function Pricing() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
          Pricing
        </h1>
        <p className="mt-6 text-lg text-gray-600">
          Simple, transparent pricing for everyone.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="rounded-lg border border-gray-200 p-8"
          >
            <h2 className="text-xl font-semibold text-gray-900">{plan.name}</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {plan.price}
              {plan.price !== "Custom" && (
                <span className="text-sm font-normal text-gray-600">/month</span>
              )}
            </p>
            <p className="mt-2 text-sm text-gray-600">{plan.description}</p>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center text-sm text-gray-600">
                  <svg
                    className="mr-2 h-4 w-4 text-gray-900"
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
                  {feature}
                </li>
              ))}
            </ul>
            <button className="mt-8 w-full rounded-lg bg-gray-900 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors">
              Get started
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
