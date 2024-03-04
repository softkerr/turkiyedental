import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dental Travel to Turkey | Türkiye Dental",
  description:
    "Plan your dental travel to Turkey. Discover all-inclusive packages, travel arrangements, and everything you need for your dental tourism journey.",
};

export default function DentalTravelPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Dental Travel to Turkey
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Combine world-class dental care with an unforgettable vacation in
              beautiful Turkey
            </p>
          </div>
        </div>
      </section>

      {/* Why Dental Travel */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary">Dental Travel</span> to
              Turkey?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Turkey has become the world&apos;s leading destination for dental
              tourism, offering the perfect combination of quality,
              affordability, and adventure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "💰",
                title: "Save 50-70%",
                description:
                  "Get the same quality treatments at a fraction of the cost compared to Western countries",
              },
              {
                icon: "🏆",
                title: "World-Class Quality",
                description:
                  "ISO certified clinics with internationally trained dentists and European standards",
              },
              {
                icon: "✈️",
                title: "Perfect Location",
                description:
                  "Easy access from Europe, Middle East, and Asia with modern airports",
              },
              {
                icon: "🏖️",
                title: "Amazing Destination",
                description:
                  "Explore Istanbul, relax on beaches, enjoy rich culture and delicious cuisine",
              },
              {
                icon: "📦",
                title: "All-Inclusive Packages",
                description:
                  "Treatment, accommodation, transfers, and sightseeing all arranged for you",
              },
              {
                icon: "⏰",
                title: "No Waiting Lists",
                description:
                  "Get your treatment scheduled within days, not months like in other countries",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All-Inclusive Packages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              All-Inclusive{" "}
              <span className="text-primary">Travel Packages</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for a comfortable and stress-free dental
              journey
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Economy Package",
                price: "Included",
                features: [
                  "Airport pickup & drop-off",
                  "3-star hotel accommodation",
                  "Daily clinic transfers",
                  "Local SIM card",
                  "City tour guide",
                  "24/7 patient coordinator",
                ],
                popular: false,
              },
              {
                name: "Premium Package",
                price: "Included",
                features: [
                  "VIP airport service",
                  "4-star hotel accommodation",
                  "Private car transfers",
                  "Local SIM card & WiFi",
                  "Istanbul highlights tour",
                  "Bosphorus cruise",
                  "24/7 multilingual support",
                  "Restaurant recommendations",
                ],
                popular: true,
              },
              {
                name: "Luxury Package",
                price: "Included",
                features: [
                  "First-class airport experience",
                  "5-star hotel accommodation",
                  "Private chauffeur service",
                  "Premium local SIM card",
                  "Private city tours",
                  "Bosphorus dinner cruise",
                  "Spa & wellness access",
                  "Personal concierge",
                  "Fine dining experiences",
                ],
                popular: false,
              },
            ].map((pkg, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 ${
                  pkg.popular
                    ? "border-4 border-accent shadow-2xl transform scale-105"
                    : "border-2 border-gray-200 shadow-lg"
                }`}
              >
                {pkg.popular && (
                  <div className="bg-accent text-white text-center py-2 px-4 rounded-lg mb-4 font-bold">
                    🌟 MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {pkg.name}
                </h3>
                <div className="text-3xl font-bold text-primary mb-6">
                  {pkg.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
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
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center py-3 rounded-lg font-semibold transition-colors ${
                    pkg.popular
                      ? "bg-accent text-white hover:bg-accent-dark"
                      : "bg-primary text-white hover:bg-primary-dark"
                  }`}
                >
                  Get This Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Itinerary Example */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sample 7-Day{" "}
              <span className="text-primary">Travel Itinerary</span>
            </h2>
            <p className="text-xl text-gray-600">
              Here&apos;s what a typical dental travel week looks like
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                day: "Day 1",
                title: "Arrival & Consultation",
                activities: [
                  "Airport pickup by our team",
                  "Hotel check-in",
                  "Initial consultation & X-rays",
                  "Treatment plan discussion",
                  "Evening: Welcome dinner",
                ],
              },
              {
                day: "Day 2",
                title: "First Treatment Session",
                activities: [
                  "Morning: Dental treatment begins",
                  "Afternoon: Rest at hotel",
                  "Evening: Free time to explore",
                ],
              },
              {
                day: "Day 3",
                title: "Treatment & Sightseeing",
                activities: [
                  "Morning: Continue treatment",
                  "Afternoon: Guided Istanbul tour",
                  "Visit: Blue Mosque, Hagia Sophia",
                ],
              },
              {
                day: "Day 4",
                title: "Treatment Day",
                activities: [
                  "Full day treatment session",
                  "Evening: Rest and recovery",
                ],
              },
              {
                day: "Day 5",
                title: "Final Treatment & Leisure",
                activities: [
                  "Morning: Final treatment session",
                  "Afternoon: Grand Bazaar shopping",
                  "Evening: Bosphorus cruise",
                ],
              },
              {
                day: "Day 6",
                title: "Leisure Day",
                activities: [
                  "Free day for sightseeing",
                  "Optional: Topkapi Palace visit",
                  "Turkish bath experience",
                  "Traditional Turkish cuisine",
                ],
              },
              {
                day: "Day 7",
                title: "Final Check & Departure",
                activities: [
                  "Final dental check-up",
                  "Care instructions & medications",
                  "Airport transfer",
                  "Fly home with a new smile!",
                ],
              },
            ].map((day, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start">
                  <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {day.day}
                      </h3>
                      <span className="text-sm font-semibold text-accent uppercase">
                        {day.title}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {day.activities.map((activity, idx) => (
                        <li
                          key={idx}
                          className="flex items-start text-gray-600"
                        >
                          <span className="text-accent mr-2">•</span>
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Pack */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What to <span className="text-primary">Pack</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="text-3xl mr-3">📄</span>
                Documents
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Passport (valid 6+ months)</li>
                <li>• Travel insurance documents</li>
                <li>• Medical records & X-rays</li>
                <li>• Flight tickets & hotel booking</li>
                <li>• Credit/debit cards</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="text-3xl mr-3">💊</span>
                Health Items
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Current medications</li>
                <li>• Pain relievers (if needed)</li>
                <li>• Toothbrush & toothpaste</li>
                <li>• Hand sanitizer</li>
                <li>• Face masks</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="text-3xl mr-3">👕</span>
                Clothing
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Comfortable casual wear</li>
                <li>• Light jacket or sweater</li>
                <li>• Comfortable walking shoes</li>
                <li>• Modest clothing for mosques</li>
                <li>• Swimwear (if visiting spa)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Plan Your Dental Travel?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Contact us today for a personalized travel package and treatment
            plan
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Get Free Consultation
            </Link>
            <Link
              href="/treatments"
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              View Treatments
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
