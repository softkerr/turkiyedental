import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Turkish Visa Information | Türkiye Dental",
  description:
    "Complete guide to Turkish visa requirements for dental tourists. Learn about e-visa, visa-free entry, and application process.",
};

export default function TurkishVisaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Turkish Visa Information
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Everything you need to know about entering Turkey for your dental
              treatment
            </p>
          </div>
        </div>
      </section>

      {/* Visa Options Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visa <span className="text-primary">Options</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Visa-Free Entry",
                icon: "✅",
                description:
                  "Many nationalities can enter Turkey without a visa",
                duration: "Up to 90 days",
                color: "bg-green-50 border-green-500",
              },
              {
                title: "E-Visa",
                icon: "💻",
                description: "Quick and easy online visa application",
                duration: "Usually 30-90 days",
                color: "bg-blue-50 border-blue-500",
              },
              {
                title: "Sticker Visa",
                icon: "📄",
                description: "Traditional visa from embassy/consulate",
                duration: "Varies by type",
                color: "bg-purple-50 border-purple-500",
              },
            ].map((option, index) => (
              <div
                key={index}
                className={`rounded-xl p-8 border-2 ${option.color} text-center`}
              >
                <div className="text-6xl mb-4">{option.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {option.title}
                </h3>
                <p className="text-gray-600 mb-4">{option.description}</p>
                <div className="inline-block bg-white px-4 py-2 rounded-lg text-sm font-semibold text-gray-900">
                  {option.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa-Free Countries */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visa-Free <span className="text-primary">Countries</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Citizens of these countries can enter Turkey without a visa for
              tourism/medical purposes
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  region: "🇪🇺 Europe",
                  countries: [
                    "Germany",
                    "France",
                    "Spain",
                    "Italy",
                    "Netherlands",
                    "Belgium",
                    "Switzerland",
                    "Austria",
                    "Sweden",
                    "Denmark",
                    "Norway",
                    "Finland",
                    "Greece",
                    "Poland",
                  ],
                },
                {
                  region: "🌎 Americas",
                  countries: [
                    "Argentina",
                    "Brazil",
                    "Chile",
                    "Mexico",
                    "Uruguay",
                    "Venezuela",
                    "Costa Rica",
                    "El Salvador",
                    "Guatemala",
                    "Honduras",
                    "Nicaragua",
                  ],
                },
                {
                  region: "🌏 Asia & Others",
                  countries: [
                    "Japan",
                    "South Korea",
                    "Malaysia",
                    "Singapore",
                    "Hong Kong",
                    "Thailand",
                    "Brunei",
                    "Indonesia (90 days)",
                    "Kazakhstan",
                    "Kyrgyzstan",
                    "Turkmenistan",
                    "Uzbekistan",
                  ],
                },
              ].map((region, index) => (
                <div key={index}>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    {region.region}
                  </h3>
                  <ul className="space-y-2">
                    {region.countries.map((country, idx) => (
                      <li
                        key={idx}
                        className="flex items-center text-gray-600 text-sm"
                      >
                        <svg
                          className="w-4 h-4 text-green-500 mr-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {country}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Note:</strong> Visa-free stay is typically 90 days
                within a 180-day period. Always check the latest requirements as
                regulations may change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* E-Visa Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How to Apply for <span className="text-primary">E-Visa</span>
            </h2>
            <p className="text-xl text-gray-600">
              Quick and easy online process - Get your visa in minutes!
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Visit Official Website",
                  description:
                    "Go to www.evisa.gov.tr (official Turkish e-Visa portal)",
                  tips: [
                    "Make sure you're on the official .gov.tr website",
                    "Avoid third-party websites that charge extra fees",
                  ],
                },
                {
                  step: "2",
                  title: "Fill Application Form",
                  description:
                    "Enter your personal information and travel details",
                  tips: [
                    "Have your passport ready",
                    "Information must match your passport exactly",
                    "Enter your arrival date (can be approximate)",
                  ],
                },
                {
                  step: "3",
                  title: "Make Payment",
                  description: "Pay the e-Visa fee using credit/debit card",
                  tips: [
                    "Fee varies by nationality ($20-60 USD)",
                    "Secure payment through government portal",
                    "Keep your payment receipt",
                  ],
                },
                {
                  step: "4",
                  title: "Receive E-Visa",
                  description: "Download and print your e-Visa",
                  tips: [
                    "Usually received within minutes via email",
                    "Print 2 copies - one for immigration, one for backup",
                    "Save digital copy on your phone",
                  ],
                },
              ].map((step, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 flex">
                  <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mr-6 flex-shrink-0">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 mb-3">{step.description}</p>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        💡 Tips:
                      </p>
                      <ul className="space-y-1">
                        {step.tips.map((tip, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-600 flex items-start"
                          >
                            <span className="text-accent mr-2">•</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-green-50 border-2 border-green-500 rounded-xl p-6">
              <div className="flex items-start">
                <div className="text-4xl mr-4">⚡</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Processing Time
                  </h3>
                  <p className="text-gray-700">
                    E-Visas are typically approved{" "}
                    <strong>within minutes</strong>. However, apply at least 48
                    hours before your trip to allow for any potential delays or
                    issues.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Required <span className="text-primary">Documents</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                For E-Visa Application
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "Passport",
                    desc: "Valid for at least 6 months from entry date",
                  },
                  {
                    title: "Email Address",
                    desc: "To receive your e-Visa",
                  },
                  {
                    title: "Credit/Debit Card",
                    desc: "For payment (Visa, Mastercard, UnionPay)",
                  },
                  {
                    title: "Travel Details",
                    desc: "Approximate arrival date and accommodation info",
                  },
                ].map((doc, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-accent mr-3 mt-0.5 flex-shrink-0"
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

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                At Immigration
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "Passport",
                    desc: "Original passport with valid visa",
                  },
                  {
                    title: "Printed E-Visa",
                    desc: "Physical copy of your e-Visa",
                  },
                  {
                    title: "Return Ticket",
                    desc: "Proof of onward travel",
                  },
                  {
                    title: "Hotel Reservation",
                    desc: "Accommodation confirmation (we provide this)",
                  },
                  {
                    title: "Travel Insurance",
                    desc: "Recommended but not mandatory",
                  },
                ].map((doc, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-accent mr-3 mt-0.5 flex-shrink-0"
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
          </div>
        </div>
      </section>

      {/* Important Information */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Important <span className="text-primary">Information</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: "⏱️",
                title: "Validity Period",
                content:
                  "E-Visas are typically valid for 180 days from the issue date. You can enter Turkey multiple times within this period, but each stay cannot exceed the allowed duration (usually 30-90 days).",
              },
              {
                icon: "💵",
                title: "Visa Fees",
                content:
                  "Fees vary by nationality: USA ($50), UK ($20), Australia ($20), Canada ($60). Fees are non-refundable even if your visa is denied.",
              },
              {
                icon: "🏥",
                title: "Medical Tourism",
                content:
                  "You can enter Turkey on a tourist visa for medical/dental treatment. No special medical visa is required. Bring your treatment confirmation from us.",
              },
              {
                icon: "📅",
                title: "Overstaying",
                content:
                  "Do not overstay your visa! Overstaying can result in fines, deportation, and future entry bans. If you need to extend, contact us immediately.",
              },
              {
                icon: "✈️",
                title: "Transit Visa",
                content:
                  "If you're just transiting through Turkey (not leaving the airport), you typically don't need a visa for stays under 24 hours.",
              },
            ].map((info, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 flex items-start"
              >
                <div className="text-4xl mr-6 flex-shrink-0">{info.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {info.title}
                  </h3>
                  <p className="text-gray-600">{info.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* We Can Help */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">We&apos;re Here to Help!</h2>
          <p className="text-xl text-gray-100 mb-8">
            Our team can assist you with visa information and provide all
            necessary documentation for your dental travel to Turkey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://www.evisa.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center justify-center"
            >
              Visit E-Visa Portal
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
