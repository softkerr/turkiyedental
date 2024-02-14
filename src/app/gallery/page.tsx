import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Before & After Gallery | Türkiye Dental",
  description:
    "View our impressive before and after photos of dental treatments performed at Türkiye Dental.",
};

export default function GalleryPage() {
  const categories = [
    { name: "Dental Implants", count: 24 },
    { name: "Veneers", count: 18 },
    { name: "Smile Makeover", count: 15 },
    { name: "Crowns & Bridges", count: 12 },
    { name: "Teeth Whitening", count: 10 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Before & After Gallery
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              See the amazing transformations we&apos;ve achieved for our
              patients
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Browse through our collection of successful dental
              transformations. All photos are from real patients who have
              received treatment at our clinic.
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 text-center cursor-pointer hover:border-primary border-2 border-transparent"
              >
                <div className="text-5xl mb-4">📸</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600">{category.count} Photos</p>
              </div>
            ))}
          </div>

          {/* Placeholder Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                treatment: "Dental Implants",
                description: "Full smile restoration with 6 implants",
              },
              {
                id: 2,
                treatment: "Veneers",
                description: "Hollywood smile with 16 porcelain veneers",
              },
              {
                id: 3,
                treatment: "Smile Makeover",
                description:
                  "Complete transformation with veneers and whitening",
              },
              {
                id: 4,
                treatment: "All-on-4",
                description: "Full arch replacement with immediate loading",
              },
              {
                id: 5,
                treatment: "Crowns & Bridges",
                description: "Natural-looking zirconia crowns",
              },
              {
                id: 6,
                treatment: "Teeth Whitening",
                description: "Professional laser whitening - 8 shades lighter",
              },
              {
                id: 7,
                treatment: "Orthodontics",
                description: "Teeth straightening with clear aligners",
              },
              {
                id: 8,
                treatment: "Composite Bonding",
                description: "Smile enhancement with minimal preparation",
              },
              {
                id: 9,
                treatment: "Gum Contouring",
                description: "Gummy smile correction for perfect proportions",
              },
            ].map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer"
              >
                <div className="aspect-video bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center relative overflow-hidden">
                  <div className="text-center z-10">
                    <div className="text-6xl mb-2">🦷</div>
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                      <p className="text-white font-semibold">Before & After</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-accent uppercase">
                      {item.treatment}
                    </span>
                    <span className="text-xs text-gray-500">
                      Case #{item.id}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    Patient Transformation
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-xl text-gray-700 mb-6">
              Want similar results? Get your free consultation today!
            </p>
            <a
              href="/contact"
              className="inline-block bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Patient Success Stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Patient <span className="text-primary">Success Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real transformations from real patients who trusted us with their
              smiles
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                name: "Sarah M.",
                country: "United Kingdom",
                treatment: "Full Smile Makeover",
                story:
                  "After years of hiding my smile, I finally decided to do something about it. The team at Türkiye Dental gave me the confidence I had been missing. The results exceeded all my expectations!",
                results: [
                  "16 Porcelain Veneers",
                  "Teeth Whitening",
                  "Gum Contouring",
                ],
              },
              {
                name: "Michael R.",
                country: "Germany",
                treatment: "All-on-4 Dental Implants",
                story:
                  "I was skeptical about dental tourism at first, but the professionalism and quality of care I received was outstanding. I got a complete set of new teeth in just one week!",
                results: [
                  "All-on-4 Upper Arch",
                  "All-on-4 Lower Arch",
                  "Immediate Loading",
                ],
              },
              {
                name: "Emma L.",
                country: "Australia",
                treatment: "Dental Implants & Veneers",
                story:
                  "The combination of quality, affordability, and the beautiful city of Istanbul made this the best decision. My dental work looks completely natural and I saved thousands!",
                results: [
                  "4 Dental Implants",
                  "12 Veneers",
                  "Professional Cleaning",
                ],
              },
            ].map((story, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8">
                <div className="flex items-start mb-6">
                  <div className="text-5xl mr-4">👤</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {story.name}
                    </h3>
                    <p className="text-gray-600">{story.country}</p>
                    <span className="inline-block mt-2 text-xs font-semibold text-accent uppercase">
                      {story.treatment}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 italic mb-6">
                  &ldquo;{story.story}&rdquo;
                </p>

                <div className="border-t border-gray-200 pt-4">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Treatment Included:
                  </h4>
                  <ul className="space-y-2">
                    {story.results.map((result, idx) => (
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
                        <span className="text-gray-700">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                1000+
              </div>
              <div className="text-gray-200">Successful Cases</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                98%
              </div>
              <div className="text-gray-200">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                50+
              </div>
              <div className="text-gray-200">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                15+
              </div>
              <div className="text-gray-200">Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
