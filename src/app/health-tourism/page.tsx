import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Health Tourism in Turkey | Türkiye Dental",
  description:
    "Discover why Turkey is a leading destination for health tourism. World-class medical facilities, experienced doctors, and affordable prices.",
};

export default function HealthTourismPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Health Tourism in Turkey
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              World-class healthcare meets rich cultural heritage and affordable
              excellence
            </p>
          </div>
        </div>
      </section>

      {/* Why Turkey for Health Tourism */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary">Turkey</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Turkey has emerged as a global leader in health tourism, combining
              medical excellence with competitive pricing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🏥",
                title: "JCI Accredited Hospitals",
                description:
                  "50+ internationally accredited facilities meeting global healthcare standards",
                highlight: "Top 10 worldwide",
              },
              {
                icon: "👨‍⚕️",
                title: "Experienced Specialists",
                description:
                  "Highly qualified doctors trained in Europe, USA, and leading institutions",
                highlight: "15,000+ specialist doctors",
              },
              {
                icon: "💰",
                title: "Competitive Pricing",
                description:
                  "Save 50-70% compared to USA, UK, and Western Europe",
                highlight: "Best value globally",
              },
              {
                icon: "🌍",
                title: "Strategic Location",
                description:
                  "Easy access from Europe, Middle East, and Asia with major airlines",
                highlight: "3-hour flight from most EU capitals",
              },
              {
                icon: "🔬",
                title: "Advanced Technology",
                description:
                  "Latest medical equipment and cutting-edge treatment methods",
                highlight: "State-of-the-art facilities",
              },
              {
                icon: "🗣️",
                title: "Multilingual Care",
                description:
                  "Medical staff speaking English, Arabic, German, Russian, and more",
                highlight: "20+ languages supported",
              },
            ].map((reason, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600 mb-4">{reason.description}</p>
                <div className="inline-block bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold">
                  {reason.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Turkey by the Numbers
            </h2>
            <p className="text-xl text-gray-100">
              A growing destination for global medical travelers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                number: "1.5M+",
                label: "Medical Tourists Annually",
                year: "2023",
              },
              {
                number: "$1.5B+",
                label: "Health Tourism Revenue",
                year: "2023",
              },
              {
                number: "50+",
                label: "JCI Accredited Hospitals",
                year: "2024",
              },
              {
                number: "300+",
                label: "International Destinations",
                year: "Connected",
              },
              {
                number: "70%",
                label: "Average Cost Savings",
                year: "vs. USA/EU",
              },
              {
                number: "15,000+",
                label: "Specialist Doctors",
                year: "Active",
              },
              { number: "98%", label: "Patient Satisfaction", year: "Average" },
              {
                number: "#3",
                label: "Global Health Tourism Rank",
                year: "2024",
              },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-white font-semibold mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-300">{stat.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Specialties */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Medical <span className="text-primary">Specialties</span>
            </h2>
            <p className="text-xl text-gray-600">
              Turkey excels in various medical fields
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                specialty: "Dental Care",
                treatments: [
                  "Dental Implants",
                  "Veneers & Smile Makeover",
                  "All-on-4/6",
                  "Orthodontics",
                ],
                savings: "Up to 70%",
                icon: "🦷",
              },
              {
                specialty: "Hair Transplantation",
                treatments: [
                  "FUE Method",
                  "DHI Technique",
                  "Sapphire FUE",
                  "PRP Therapy",
                ],
                savings: "Up to 75%",
                icon: "💇",
              },
              {
                specialty: "Plastic Surgery",
                treatments: [
                  "Rhinoplasty",
                  "Breast Augmentation",
                  "Liposuction",
                  "Facelift",
                ],
                savings: "Up to 65%",
                icon: "✨",
              },
              {
                specialty: "Eye Surgery",
                treatments: [
                  "LASIK",
                  "Cataract Surgery",
                  "Retinal Surgery",
                  "Glaucoma Treatment",
                ],
                savings: "Up to 60%",
                icon: "👁️",
              },
              {
                specialty: "Orthopedics",
                treatments: [
                  "Knee Replacement",
                  "Hip Replacement",
                  "Spinal Surgery",
                  "Sports Injuries",
                ],
                savings: "Up to 70%",
                icon: "🦴",
              },
              {
                specialty: "Cardiology",
                treatments: [
                  "Bypass Surgery",
                  "Valve Replacement",
                  "Angioplasty",
                  "Pacemaker",
                ],
                savings: "Up to 60%",
                icon: "❤️",
              },
              {
                specialty: "Oncology",
                treatments: [
                  "Cancer Treatment",
                  "Radiotherapy",
                  "Chemotherapy",
                  "Immunotherapy",
                ],
                savings: "Up to 55%",
                icon: "🎗️",
              },
              {
                specialty: "IVF & Fertility",
                treatments: [
                  "IVF Treatment",
                  "Egg Donation",
                  "Sperm Donation",
                  "Genetic Testing",
                ],
                savings: "Up to 65%",
                icon: "👶",
              },
            ].map((specialty, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="text-4xl mr-4">{specialty.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {specialty.specialty}
                    </h3>
                  </div>
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap">
                    {specialty.savings}
                  </div>
                </div>
                <ul className="space-y-2">
                  {specialty.treatments.map((treatment, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-gray-600 text-sm"
                    >
                      <svg
                        className="w-4 h-4 text-accent mr-2 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {treatment}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation & Quality */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quality & <span className="text-primary">Accreditation</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Turkish healthcare facilities meet stringent international
              standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "JCI Accreditation",
                description:
                  "Joint Commission International - the gold standard in global healthcare",
                badge: "50+ Hospitals",
              },
              {
                title: "ISO Certification",
                description:
                  "International quality management standards across facilities",
                badge: "ISO 9001:2015",
              },
              {
                title: "EU Standards",
                description:
                  "Compliance with European Union medical device regulations",
                badge: "CE Certified",
              },
              {
                title: "MOH Approval",
                description:
                  "Turkish Ministry of Health oversight and regulation",
                badge: "Government Licensed",
              },
            ].map((accred, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 text-center"
              >
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {accred.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {accred.description}
                </p>
                <div className="inline-block bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {accred.badge}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 border-2 border-blue-500 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              What is JCI Accreditation?
            </h3>
            <p className="text-gray-700 mb-4">
              <strong>Joint Commission International (JCI)</strong> is the
              world's leading healthcare accreditation organization.
              JCI-accredited hospitals must meet over 1,200 rigorous standards
              covering patient safety, quality of care, infection control, and
              more.
            </p>
            <p className="text-gray-700">
              Turkey has{" "}
              <strong>more JCI-accredited hospitals than most countries</strong>
              , placing it among the top 10 globally. This ensures you receive
              the same level of care you'd expect from top hospitals in the USA
              or Europe.
            </p>
          </div>
        </div>
      </section>

      {/* Cost Comparison */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cost <span className="text-primary">Comparison</span>
            </h2>
            <p className="text-xl text-gray-600">
              Same quality, significantly lower prices
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Treatment</th>
                  <th className="px-6 py-4 text-center">USA</th>
                  <th className="px-6 py-4 text-center">UK</th>
                  <th className="px-6 py-4 text-center">Germany</th>
                  <th className="px-6 py-4 text-center">Turkey</th>
                  <th className="px-6 py-4 text-center">Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    treatment: "Dental Implant",
                    usa: "$3,000",
                    uk: "£2,500",
                    germany: "€2,000",
                    turkey: "$500",
                    savings: "70-85%",
                  },
                  {
                    treatment: "Porcelain Veneers (per tooth)",
                    usa: "$1,500",
                    uk: "£1,000",
                    germany: "€800",
                    turkey: "$250",
                    savings: "70-85%",
                  },
                  {
                    treatment: "Hair Transplant (3000 grafts)",
                    usa: "$15,000",
                    uk: "£10,000",
                    germany: "€8,000",
                    turkey: "$2,000",
                    savings: "75-87%",
                  },
                  {
                    treatment: "LASIK Eye Surgery",
                    usa: "$4,000",
                    uk: "£3,000",
                    germany: "€2,500",
                    turkey: "$1,500",
                    savings: "50-63%",
                  },
                  {
                    treatment: "Rhinoplasty",
                    usa: "$8,000",
                    uk: "£6,000",
                    germany: "€5,000",
                    turkey: "$2,500",
                    savings: "60-69%",
                  },
                  {
                    treatment: "Knee Replacement",
                    usa: "$35,000",
                    uk: "£12,000",
                    germany: "€15,000",
                    turkey: "$8,500",
                    savings: "43-76%",
                  },
                ].map((row, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {row.treatment}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600">
                      {row.usa}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600">
                      {row.uk}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600">
                      {row.germany}
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-primary">
                      {row.turkey}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {row.savings}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              * Prices are approximate averages and may vary. Savings calculated
              against USA prices.
            </p>
          </div>
        </div>
      </section>

      {/* Patient Rights */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your <span className="text-primary">Patient Rights</span>
            </h2>
            <p className="text-xl text-gray-600">
              Turkish law protects all patients, including medical tourists
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                right: "Right to Information",
                description:
                  "Receive complete information about your treatment, risks, and alternatives in a language you understand",
              },
              {
                right: "Right to Choose",
                description:
                  "Freedom to choose your doctor, hospital, and treatment options without coercion",
              },
              {
                right: "Right to Privacy",
                description:
                  "Your medical information is confidential and protected under Turkish law (KVKK - similar to GDPR)",
              },
              {
                right: "Right to Consent",
                description:
                  "No treatment can be performed without your informed written consent",
              },
              {
                right: "Right to Medical Records",
                description:
                  "Access to your complete medical records and test results at any time",
              },
              {
                right: "Right to Quality Care",
                description:
                  "Receive treatment meeting international medical standards and best practices",
              },
              {
                right: "Right to Complain",
                description:
                  "File complaints with hospital administration or Ministry of Health if standards are not met",
              },
              {
                right: "Right to Compensation",
                description:
                  "Legal recourse for medical malpractice through Turkish courts or arbitration",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg p-6 flex items-start"
              >
                <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center mr-4 flex-shrink-0 font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.right}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Patients Choose Turkey */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Beyond Healthcare: The{" "}
              <span className="text-primary">Complete Experience</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Recovery in Paradise",
                description:
                  "Recover in beautiful coastal cities or historic Istanbul. Many hotels and recovery centers offer stunning views and peaceful environments perfect for healing.",
                icon: "🏖️",
              },
              {
                title: "Cultural Experience",
                description:
                  "Combine your treatment with tourism. Visit UNESCO World Heritage sites, experience Turkish hospitality, and enjoy world-class cuisine.",
                icon: "🕌",
              },
              {
                title: "Warm Hospitality",
                description:
                  "Turkish culture values guest care. Experience genuine warmth and personalized attention from medical staff and locals alike.",
                icon: "🤝",
              },
              {
                title: "Easy Logistics",
                description:
                  "We handle everything: airport transfers, hotel bookings, translation services, and treatment coordination. Just focus on your recovery.",
                icon: "✈️",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg flex items-start"
              >
                <div className="text-5xl mr-6 flex-shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience World-Class Healthcare?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Join 1.5 million annual medical tourists who choose Turkey for
            quality, affordability, and an unforgettable experience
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
