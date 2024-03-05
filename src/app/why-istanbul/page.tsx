import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Istanbul, Turkey for Dental Care | Türkiye Dental",
  description:
    "Discover why Istanbul is the perfect destination for dental tourism. Learn about the city's unique advantages, culture, and world-class healthcare.",
};

export default function WhyIstanbulPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Why Istanbul, Turkey?
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              The perfect blend of world-class dental care, rich culture, and
              unforgettable experiences
            </p>
          </div>
        </div>
      </section>

      {/* Istanbul Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Istanbul: Where East Meets West
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Istanbul is the only city in the world that spans two continents
                - Europe and Asia. This unique position makes it incredibly
                accessible from anywhere in the world and creates a fascinating
                cultural blend.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                With over 15 million residents, Istanbul is not just
                Turkey&apos;s largest city but also its economic and cultural
                heart. The city combines ancient history with modern
                infrastructure, making it ideal for medical tourism.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-primary mb-1">
                    15M+
                  </div>
                  <div className="text-sm text-gray-600">Population</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-primary mb-1">
                    2000+
                  </div>
                  <div className="text-sm text-gray-600">Years of History</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-primary mb-1">3</div>
                  <div className="text-sm text-gray-600">Major Airports</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-primary mb-1">#1</div>
                  <div className="text-sm text-gray-600">Dental Tourism</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-accent to-accent-dark rounded-2xl p-12 text-white text-center">
              <div className="text-8xl mb-6">🌍</div>
              <h3 className="text-2xl font-bold mb-4">Gateway to the World</h3>
              <p className="text-lg">
                Direct flights from over 300 destinations worldwide. Located at
                the crossroads of Europe, Asia, and the Middle East.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Reasons */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Top Reasons to Choose{" "}
              <span className="text-primary">Istanbul</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: "✈️",
                title: "Exceptional Accessibility",
                description:
                  "Istanbul Airport is one of the world's largest and most modern airports. Direct flights from over 300 cities worldwide. Average flight time: 3 hours from Europe, 4 hours from Middle East.",
                highlights: [
                  "3 major airports",
                  "300+ destinations",
                  "Modern infrastructure",
                ],
              },
              {
                icon: "🏥",
                title: "World-Class Healthcare",
                description:
                  "Turkey has invested heavily in healthcare infrastructure. Istanbul hosts over 500 JCI-accredited facilities and internationally trained medical professionals.",
                highlights: [
                  "500+ JCI facilities",
                  "European standards",
                  "Latest technology",
                ],
              },
              {
                icon: "💰",
                title: "Unbeatable Value",
                description:
                  "Save 50-70% compared to Western Europe or North America while receiving the same or better quality of care. All-inclusive packages make budgeting easy.",
                highlights: [
                  "50-70% savings",
                  "No hidden costs",
                  "Package deals",
                ],
              },
              {
                icon: "🗣️",
                title: "English Widely Spoken",
                description:
                  "Medical professionals and tourism staff are fluent in English. Many also speak German, French, Arabic, and Russian. Language is never a barrier.",
                highlights: [
                  "Multilingual staff",
                  "English fluency",
                  "Translation services",
                ],
              },
              {
                icon: "🏛️",
                title: "Rich History & Culture",
                description:
                  "Explore 2000+ years of history. Visit the Blue Mosque, Hagia Sophia, Topkapi Palace, and Grand Bazaar. Turn your medical trip into an unforgettable cultural experience.",
                highlights: [
                  "UNESCO sites",
                  "Historical landmarks",
                  "Cultural experiences",
                ],
              },
              {
                icon: "🍽️",
                title: "Incredible Cuisine",
                description:
                  "Turkish cuisine is recognized as one of the world's finest. From street food to fine dining, enjoy delicious and healthy Mediterranean meals during your stay.",
                highlights: [
                  "Fresh ingredients",
                  "Mediterranean diet",
                  "Diverse options",
                ],
              },
              {
                icon: "🏨",
                title: "Excellent Accommodation",
                description:
                  "From budget-friendly hotels to 5-star luxury resorts, Istanbul offers world-class accommodation at every price point. Many located near medical facilities.",
                highlights: [
                  "All price ranges",
                  "Modern facilities",
                  "Great locations",
                ],
              },
              {
                icon: "🌉",
                title: "Unique Experiences",
                description:
                  "Take a Bosphorus cruise, relax in a traditional Turkish bath, shop in centuries-old bazaars, and enjoy vibrant nightlife. There's something for everyone.",
                highlights: [
                  "Bosphorus cruises",
                  "Turkish baths",
                  "Shopping & culture",
                ],
              },
            ].map((reason, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600 mb-4">{reason.description}</p>
                <div className="flex flex-wrap gap-2">
                  {reason.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Climate & Weather */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Perfect <span className="text-primary">Climate</span> Year-Round
            </h2>
            <p className="text-xl text-gray-600">
              Mild winters and warm summers make Istanbul comfortable to visit
              any time
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                season: "Spring",
                months: "Mar-May",
                temp: "15-20°C",
                desc: "Mild & Pleasant",
              },
              {
                season: "Summer",
                months: "Jun-Aug",
                temp: "25-30°C",
                desc: "Warm & Sunny",
              },
              {
                season: "Autumn",
                months: "Sep-Nov",
                temp: "15-25°C",
                desc: "Perfect Weather",
              },
              {
                season: "Winter",
                months: "Dec-Feb",
                temp: "5-10°C",
                desc: "Cool & Mild",
              },
            ].map((season, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 text-center"
              >
                <div className="text-2xl font-bold text-primary mb-2">
                  {season.season}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  {season.months}
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-1">
                  {season.temp}
                </div>
                <div className="text-sm text-gray-600">{season.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Must-Visit Places */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Must-Visit <span className="text-primary">Places</span> in
              Istanbul
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Hagia Sophia",
                description:
                  "1500-year-old architectural masterpiece, former church and mosque",
                icon: "🕌",
              },
              {
                name: "Blue Mosque",
                description: "Stunning Ottoman mosque with blue İznik tiles",
                icon: "🕌",
              },
              {
                name: "Topkapi Palace",
                description: "Ottoman sultans' palace with treasury and harem",
                icon: "👑",
              },
              {
                name: "Grand Bazaar",
                description: "World's oldest covered market with 4000+ shops",
                icon: "🏪",
              },
              {
                name: "Bosphorus Strait",
                description: "Scenic waterway connecting Europe and Asia",
                icon: "🌉",
              },
              {
                name: "Galata Tower",
                description: "Medieval tower with panoramic city views",
                icon: "🗼",
              },
            ].map((place, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="text-6xl mb-4">{place.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {place.name}
                </h3>
                <p className="text-gray-600">{place.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Istanbul by Numbers</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                500K+
              </div>
              <div className="text-gray-200">Medical Tourists/Year</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                300+
              </div>
              <div className="text-gray-200">Flight Destinations</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                50+
              </div>
              <div className="text-gray-200">JCI Dental Clinics</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                70%
              </div>
              <div className="text-gray-200">Average Savings</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Experience Istanbul While Transforming Your Smile
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let us help you plan the perfect dental travel experience to
            Istanbul
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Plan Your Visit Today
          </Link>
        </div>
      </section>
    </div>
  );
}
