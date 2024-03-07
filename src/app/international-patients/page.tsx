import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "International Patients Guide | Türkiye Dental",
  description:
    "Complete guide for international patients visiting Turkey for dental treatment. Learn about preparation, arrival, treatment, and aftercare.",
};

export default function InternationalPatientsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              International Patients Guide
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Everything you need to know for a smooth and successful dental
              treatment journey in Turkey
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Journey <span className="text-primary">Step by Step</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Contact Us",
                description:
                  "Fill out our contact form or call us. Share your dental concerns and needs.",
                icon: "📞",
              },
              {
                step: "2",
                title: "Treatment Plan",
                description:
                  "Receive a personalized treatment plan and detailed quote within 24 hours.",
                icon: "📋",
              },
              {
                step: "3",
                title: "Book Your Trip",
                description:
                  "Choose your travel dates. We'll arrange everything from flights to accommodation.",
                icon: "✈️",
              },
              {
                step: "4",
                title: "Arrive & Smile",
                description:
                  "We pick you up from the airport and guide you through your entire journey.",
                icon: "😊",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before You Travel */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Before You <span className="text-primary">Travel</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="text-3xl mr-3">📝</span>
                Required Documents
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "Valid Passport",
                    desc: "Must be valid for at least 6 months from travel date",
                  },
                  {
                    title: "Visa (if required)",
                    desc: "Check visa requirements for your country. E-visa available for many nationalities",
                  },
                  {
                    title: "Travel Insurance",
                    desc: "Recommended to cover unexpected situations",
                  },
                  {
                    title: "Medical Records",
                    desc: "Recent dental X-rays and previous treatment history",
                  },
                  {
                    title: "Medications List",
                    desc: "List of current medications and allergies",
                  },
                ].map((doc, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {doc.title}
                      </div>
                      <div className="text-sm text-gray-600">{doc.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="text-3xl mr-3">✅</span>
                Pre-Travel Checklist
              </h3>
              <ul className="space-y-3">
                {[
                  "Book your flights (we can help with recommendations)",
                  "Confirm your treatment dates with us",
                  "Get travel insurance coverage",
                  "Notify your bank about international travel",
                  "Exchange some currency (Turkish Lira)",
                  "Download Turkish Airlines app for easy check-in",
                  "Save our emergency contact numbers",
                  "Pack comfortable clothing for 7-10 days",
                  "Bring adapter for Turkish electrical outlets (220V)",
                  "Download WhatsApp for easy communication",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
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
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Upon Arrival */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upon <span className="text-primary">Arrival</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                title: "Airport Pickup",
                icon: "🚗",
                description:
                  "Our driver will be waiting for you at the arrivals area with a sign bearing your name. We track your flight, so even if delayed, we'll be there.",
              },
              {
                title: "Hotel Check-in",
                icon: "🏨",
                description:
                  "We'll take you directly to your pre-booked hotel. Check-in assistance provided. Our team will confirm your first appointment time.",
              },
              {
                title: "Welcome Package",
                icon: "🎁",
                description:
                  "You'll receive a welcome package including: local SIM card, city map, emergency contacts, and treatment schedule.",
              },
              {
                title: "First Consultation",
                icon: "👨‍⚕️",
                description:
                  "Usually scheduled for Day 1 or 2. Complete examination, X-rays, and detailed discussion of your treatment plan.",
              },
              {
                title: "Patient Coordinator",
                icon: "👥",
                description:
                  "Your dedicated coordinator will be available 24/7 via WhatsApp or phone to assist with any questions or needs.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 flex items-start hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mr-6 flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* During Treatment */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              During <span className="text-primary">Treatment</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Daily Schedule",
                icon: "📅",
                points: [
                  "Treatment sessions typically in mornings",
                  "Afternoons free for rest or sightseeing",
                  "Clinic transfers provided",
                  "Flexible scheduling when possible",
                ],
              },
              {
                title: "Comfort & Care",
                icon: "💙",
                points: [
                  "Modern, comfortable clinic facilities",
                  "English-speaking staff",
                  "Pain management options",
                  "Regular progress updates",
                ],
              },
              {
                title: "Free Time",
                icon: "🎭",
                points: [
                  "Sightseeing recommendations",
                  "Shopping assistance",
                  "Restaurant suggestions",
                  "Optional guided tours",
                ],
              },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-4xl mb-4 text-center">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  {item.title}
                </h3>
                <ul className="space-y-2">
                  {item.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start text-gray-600 text-sm"
                    >
                      <span className="text-accent mr-2">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* After Treatment */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              After <span className="text-primary">Treatment</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Before Departure
              </h3>
              <ul className="space-y-3">
                {[
                  "Final check-up and quality control",
                  "Receive all medical documents and X-rays",
                  "Get detailed aftercare instructions",
                  "Prescription medications if needed",
                  "Warranty documentation",
                  "Airport transfer arranged",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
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
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Follow-up Care
              </h3>
              <ul className="space-y-3">
                {[
                  "24/7 support via WhatsApp and email",
                  "Regular check-in calls for first month",
                  "Video consultations available",
                  "Coordinate with your local dentist if needed",
                  "Warranty support for all treatments",
                  "Welcome back anytime for check-ups",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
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
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ for International Patients */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently <span className="text-primary">Asked Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Do I need to speak Turkish?",
                a: "Not at all! All our staff speak fluent English. We also have coordinators who speak German, French, Arabic, and Russian.",
              },
              {
                q: "How do I pay for treatment?",
                a: "We accept cash (USD, EUR, GBP, TRY), credit cards (Visa, Mastercard), and bank transfers. A deposit is usually required to secure your booking.",
              },
              {
                q: "What if I need to stay longer?",
                a: "Not a problem! We can extend your hotel reservation and adjust your treatment schedule if needed.",
              },
              {
                q: "Can I bring a companion?",
                a: "Absolutely! We can arrange accommodation for companions at special rates. They're welcome to join tours and activities.",
              },
              {
                q: "What about food restrictions?",
                a: "Turkey offers excellent vegetarian, halal, and kosher options. Just let us know your dietary requirements.",
              },
              {
                q: "Is Turkey safe for tourists?",
                a: "Yes! Istanbul is a major tourist destination welcoming millions of visitors annually. We also provide 24/7 support for your peace of mind.",
              },
            ].map((faq, index) => (
              <details key={index} className="bg-white rounded-lg p-6 group">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
                  <span>{faq.q}</span>
                  <svg
                    className="w-5 h-5 text-primary transform group-open:rotate-180 transition-transform"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-gray-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Our international patient coordinators are here to help you every
            step of the way
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Contact Us Now
            </Link>
            <Link
              href="/dental-travel"
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              View Travel Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
