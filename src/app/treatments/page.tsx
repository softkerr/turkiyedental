import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dental Treatments in Turkey | Türkiye Dental",
  description:
    "Explore our comprehensive range of dental treatments including implants, veneers, crowns, and more at affordable prices in Turkey.",
};

export default function TreatmentsPage() {
  const treatments = [
    {
      title: "Dental Implants",
      description:
        "High-quality titanium implants with lifetime warranty. Replace missing teeth with natural-looking, permanent solutions.",
      price: "From $500",
      duration: "5-7 days",
      features: [
        "Premium titanium implants",
        "Lifetime warranty",
        "3D imaging and planning",
        "Same-day temporary teeth",
        "All-inclusive package",
      ],
      icon: "🦷",
    },
    {
      title: "Porcelain Veneers",
      description:
        "Transform your smile with premium porcelain veneers. Get the Hollywood smile you've always wanted.",
      price: "From $250",
      duration: "3-5 days",
      features: [
        "High-quality porcelain",
        "Custom color matching",
        "Minimal tooth preparation",
        "Natural appearance",
        "Stain-resistant",
      ],
      icon: "✨",
    },
    {
      title: "Crowns & Bridges",
      description:
        "Durable ceramic and zirconia crowns designed to restore your teeth perfectly and last for years.",
      price: "From $200",
      duration: "3-5 days",
      features: [
        "Zirconia or porcelain",
        "Perfect fit guaranteed",
        "Natural look",
        "Long-lasting",
        "Same-day options available",
      ],
      icon: "👑",
    },
    {
      title: "Teeth Whitening",
      description:
        "Professional laser whitening for a brighter, whiter smile in just one session.",
      price: "From $150",
      duration: "1 hour",
      features: [
        "Laser whitening",
        "Up to 8 shades lighter",
        "Safe and painless",
        "Immediate results",
        "Long-lasting effect",
      ],
      icon: "🌟",
    },
    {
      title: "Root Canal Treatment",
      description:
        "Pain-free root canal treatment using the latest technology and techniques.",
      price: "From $120",
      duration: "1-2 visits",
      features: [
        "Latest technology",
        "Pain-free procedure",
        "Expert endodontists",
        "High success rate",
        "Save your natural tooth",
      ],
      icon: "🔬",
    },
    {
      title: "Smile Makeover",
      description:
        "Complete smile transformation combining multiple treatments for stunning results.",
      price: "Custom Package",
      duration: "7-10 days",
      features: [
        "Personalized treatment plan",
        "Combination of treatments",
        "Complete transformation",
        "Expert consultation",
        "Before/after photos",
      ],
      icon: "😊",
    },
    {
      title: "All-on-4 / All-on-6",
      description:
        "Full arch restoration with just 4 or 6 implants. Get a complete set of teeth in one visit.",
      price: "From $5,000",
      duration: "5-7 days",
      features: [
        "Full arch replacement",
        "Immediate teeth",
        "Minimal surgery",
        "High success rate",
        "Natural function",
      ],
      icon: "🎯",
    },
    {
      title: "Orthodontics",
      description:
        "Straighten your teeth with modern orthodontic solutions including braces and clear aligners.",
      price: "From $1,500",
      duration: "6-18 months",
      features: [
        "Traditional or clear braces",
        "Invisible aligners",
        "Expert orthodontists",
        "Regular follow-ups",
        "Beautiful straight teeth",
      ],
      icon: "📏",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Dental Treatments in Turkey
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              World-class dental care at affordable prices. Explore our
              comprehensive range of treatments performed by expert dentists.
            </p>
          </div>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {treatments.map((treatment, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 border-2 border-transparent hover:border-primary"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{treatment.icon}</div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {treatment.price}
                    </div>
                    <div className="text-sm text-gray-600">
                      {treatment.duration}
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {treatment.title}
                </h2>

                <p className="text-gray-600 mb-6">{treatment.description}</p>

                <div className="space-y-2 mb-6">
                  {treatment.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="block text-center bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Get Free Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Contact us today for a free consultation and personalized treatment
            plan
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Get Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
