import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Türkiye Dental",
  description:
    "Get in touch with Türkiye Dental for a free consultation. We're here to answer all your questions about dental tourism in Turkey.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Contact Türkiye Dental
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Get in touch with our expert team for a free consultation and
              personalized treatment plan
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-xl text-gray-600">
              Find answers to common questions about our services
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question:
                  "How long do I need to stay in Turkey for dental treatment?",
                answer:
                  "Most treatments require 5-7 days. Simple procedures like veneers or crowns may only need 3-5 days, while dental implants typically require 5-7 days for the initial placement.",
              },
              {
                question:
                  "Is the quality of dental care in Turkey comparable to Western countries?",
                answer:
                  "Yes! Our clinics are ISO certified and follow European quality standards. Our dentists are internationally trained and use the latest technology and materials from leading global brands.",
              },
              {
                question: "What is included in the treatment package?",
                answer:
                  "Our all-inclusive packages typically include the dental treatment, accommodation, airport transfers, local transportation, and a dedicated patient coordinator. Specific inclusions vary by package.",
              },
              {
                question: "Do you provide warranty on dental work?",
                answer:
                  "Yes, we provide comprehensive warranties. Dental implants come with a lifetime warranty, while other treatments have warranties ranging from 5-10 years depending on the procedure.",
              },
              {
                question: "How much can I save compared to my home country?",
                answer:
                  "Patients typically save 50-70% compared to prices in the UK, US, or other Western countries, while receiving the same or better quality of care.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept cash, credit cards (Visa, Mastercard), bank transfers, and payment plans. A deposit is typically required to secure your appointment.",
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="bg-gray-50 rounded-lg p-6 group hover:bg-gray-100 transition-colors"
              >
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
                  <span>{faq.question}</span>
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
                <p className="mt-4 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Still have questions? We&apos;re here to help!
            </p>
            <a
              href="mailto:info@turkiyedental.com"
              className="inline-block text-primary hover:text-primary-dark font-semibold"
            >
              Email us: info@turkiyedental.com
            </a>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visit Our <span className="text-primary">Clinic</span>
            </h2>
            <p className="text-xl text-gray-600">
              Located in the heart of Istanbul, Turkey
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center text-white">
              <svg
                className="w-24 h-24 mx-auto mb-4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-xl font-semibold">Map Integration</p>
              <p className="text-gray-200 mt-2">Istanbul, Turkey</p>
            </div>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="font-bold text-gray-900 mb-2">Location</h3>
              <p className="text-gray-600">Istanbul, Turkey</p>
              <p className="text-sm text-gray-500 mt-2">
                Easy access from airport
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-3">⏰</div>
              <h3 className="font-bold text-gray-900 mb-2">Working Hours</h3>
              <p className="text-gray-600">Mon - Sat</p>
              <p className="text-sm text-gray-500 mt-2">9:00 AM - 7:00 PM</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-3">🚗</div>
              <h3 className="font-bold text-gray-900 mb-2">Free Transfer</h3>
              <p className="text-gray-600">Airport Pickup</p>
              <p className="text-sm text-gray-500 mt-2">Included in packages</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="bg-accent text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-4">24/7 Emergency Support</h3>
          <p className="text-lg mb-6">
            We provide round-the-clock support for all our patients
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+901234567890"
              className="inline-flex items-center justify-center bg-white text-accent px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +90 123 456 7890
            </a>
            <a
              href="https://wa.me/901234567890"
              className="inline-flex items-center justify-center bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
