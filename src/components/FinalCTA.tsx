"use client";

import { useState, useEffect } from "react";

// Common dog breeds for dropdown
const breeds = [
  "Labrador Retriever",
  "Golden Retriever",
  "German Shepherd",
  "French Bulldog",
  "Bulldog",
  "Poodle",
  "Beagle",
  "Rottweiler",
  "Dachshund",
  "German Shorthaired Pointer",
  "Pembroke Welsh Corgi",
  "Australian Shepherd",
  "Yorkshire Terrier",
  "Boxer",
  "Cavalier King Charles Spaniel",
  "Doberman Pinscher",
  "Great Dane",
  "Miniature Schnauzer",
  "Siberian Husky",
  "Shih Tzu",
  "Boston Terrier",
  "Bernese Mountain Dog",
  "Pomeranian",
  "Havanese",
  "Shetland Sheepdog",
  "Border Collie",
  "Brittany",
  "English Springer Spaniel",
  "Mixed Breed",
  "Other",
];

const dnaTests = ["Embark", "Wisdom Panel", "Other"];

interface FormData {
  email: string;
  dogName: string;
  breed: string;
  hasDnaResults: boolean;
  dnaTest: string;
}

export default function FinalCTA() {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    dogName: "",
    breed: "",
    hasDnaResults: false,
    dnaTest: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [waitlistPosition, setWaitlistPosition] = useState<number>(0);

  useEffect(() => {
    // Check if user already submitted
    const stored = localStorage.getItem("dogformula_waitlist");
    if (stored) {
      const data = JSON.parse(stored);
      setIsSubmitted(true);
      setWaitlistPosition(data.position);
    }
  }, []);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.dogName) {
      newErrors.dogName = "Your dog's name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to join waitlist');
      }

      setWaitlistPosition(data.position);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Waitlist submission error:', error);
      // Fallback to localStorage if API fails
      const position = Math.floor(Math.random() * 500) + 2000;
      localStorage.setItem("dogformula_waitlist", JSON.stringify({
        ...formData,
        position,
        submittedAt: new Date().toISOString(),
      }));
      setWaitlistPosition(position);
      setIsSubmitted(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="waitlist"
      className="py-20 md:py-28 bg-charcoal scroll-mt-20 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dna-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill="#FAF8F5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dna-pattern)" />
        </svg>
      </div>

      <div className="container-width section-padding relative z-10">
        <div className="max-w-2xl mx-auto">
          {!isSubmitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-10">
                <span className="text-teal text-sm font-medium uppercase tracking-eyebrow mb-4 block">
                  Join the Waitlist
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight tracking-tight text-balance">
                  Your dog&apos;s DNA has answers.{" "}
                  <span className="text-teal">Let&apos;s use them.</span>
                </h2>
                <p className="mt-6 text-lg text-cream/70">
                  Be first to get a supplement protocol designed for your dog&apos;s genetics.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-cream/80 mb-2">
                    Email address <span className="text-teal">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="you@email.com"
                    className={`w-full px-4 py-3.5 rounded-xl bg-charcoal-800 border text-cream placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all ${errors.email ? "border-warning" : "border-charcoal-700"
                      }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-sm text-warning">{errors.email}</p>
                  )}
                </div>

                {/* Dog's name */}
                <div>
                  <label htmlFor="dogName" className="block text-sm font-medium text-cream/80 mb-2">
                    Dog&apos;s name <span className="text-teal">*</span>
                  </label>
                  <input
                    type="text"
                    id="dogName"
                    value={formData.dogName}
                    onChange={(e) => handleInputChange("dogName", e.target.value)}
                    placeholder="Cooper"
                    className={`w-full px-4 py-3.5 rounded-xl bg-charcoal-800 border text-cream placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all ${errors.dogName ? "border-warning" : "border-charcoal-700"
                      }`}
                  />
                  {errors.dogName && (
                    <p className="mt-1.5 text-sm text-warning">{errors.dogName}</p>
                  )}
                </div>

                {/* Breed dropdown */}
                <div>
                  <label htmlFor="breed" className="block text-sm font-medium text-cream/80 mb-2">
                    Breed <span className="text-cream/40">(optional)</span>
                  </label>
                  <select
                    id="breed"
                    value={formData.breed}
                    onChange={(e) => handleInputChange("breed", e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-charcoal-800 border border-charcoal-700 text-cream focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23FAF8F5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 1rem center",
                      backgroundSize: "1.25rem",
                    }}
                  >
                    <option value="">Select breed...</option>
                    {breeds.map((breed) => (
                      <option key={breed} value={breed}>
                        {breed}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DNA results toggle */}
                <div className="pt-2">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-charcoal-800 border border-charcoal-700">
                    <label htmlFor="hasDnaResults" className="text-sm font-medium text-cream/80 cursor-pointer">
                      Already have DNA results?
                    </label>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={formData.hasDnaResults}
                      onClick={() => handleInputChange("hasDnaResults", !formData.hasDnaResults)}
                      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${formData.hasDnaResults ? "bg-teal" : "bg-charcoal-600"
                        }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${formData.hasDnaResults ? "translate-x-6" : "translate-x-1"
                          }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Conditional DNA test dropdown */}
                {formData.hasDnaResults && (
                  <div className="animate-fade-in">
                    <label htmlFor="dnaTest" className="block text-sm font-medium text-cream/80 mb-2">
                      Which test?
                    </label>
                    <select
                      id="dnaTest"
                      value={formData.dnaTest}
                      onChange={(e) => handleInputChange("dnaTest", e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-charcoal-800 border border-charcoal-700 text-cream focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23FAF8F5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 1rem center",
                        backgroundSize: "1.25rem",
                      }}
                    >
                      <option value="">Select test...</option>
                      {dnaTests.map((test) => (
                        <option key={test} value={test}>
                          {test}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 px-6 bg-teal text-white font-display font-semibold rounded-xl uppercase tracking-eyebrow text-sm hover:bg-teal-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2 focus:ring-offset-charcoal disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Joining...' : 'Join Waitlist'}
                </button>
              </form>

              {/* Trust badges */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                {[
                  { icon: "research", label: "Research-Backed" },
                  { icon: "vet", label: "Vet-Reviewed" },
                  { icon: "shield", label: "Satisfaction Guaranteed" },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="flex items-center gap-2 text-cream/60"
                  >
                    <div className="w-8 h-8 bg-charcoal-800 rounded-lg flex items-center justify-center">
                      {badge.icon === "research" && (
                        <svg className="w-4 h-4 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      )}
                      {badge.icon === "vet" && (
                        <svg className="w-4 h-4 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      )}
                      {badge.icon === "shield" && (
                        <svg className="w-4 h-4 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm font-medium">{badge.label}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* Success state */
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-teal/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">
                You&apos;re on the list!
              </h2>

              <p className="text-6xl font-display font-bold text-teal mb-2">
                #{waitlistPosition.toLocaleString()}
              </p>
              <p className="text-cream/60 mb-8">
                on the waitlist
              </p>

              <p className="text-cream/80 max-w-md mx-auto mb-8">
                We&apos;ll email you when it&apos;s your turn to get your dog&apos;s personalized
                supplement protocol.
              </p>

              {/* Share buttons placeholder */}
              <div className="p-6 bg-charcoal-800 rounded-xl">
                <p className="text-sm text-cream/60 mb-4">
                  Share to move up the list
                </p>
                <div className="flex items-center justify-center gap-3">
                  <button className="w-10 h-10 bg-charcoal-700 hover:bg-charcoal-600 rounded-lg flex items-center justify-center transition-colors">
                    <svg className="w-5 h-5 text-cream" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  </button>
                  <button className="w-10 h-10 bg-charcoal-700 hover:bg-charcoal-600 rounded-lg flex items-center justify-center transition-colors">
                    <svg className="w-5 h-5 text-cream" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                    </svg>
                  </button>
                  <button className="w-10 h-10 bg-charcoal-700 hover:bg-charcoal-600 rounded-lg flex items-center justify-center transition-colors">
                    <svg className="w-5 h-5 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                </div>
                <p className="text-xs text-cream/40 mt-3">[PLACEHOLDER] Referral program coming soon</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
