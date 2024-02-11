import type { Metadata } from "next";
import About from "@/components/sections/About";
import WhyTurkey from "@/components/sections/WhyTurkey";

export const metadata: Metadata = {
  title: "About Us | Türkiye Dental",
  description:
    "Learn about Türkiye Dental, Turkey's leading dental tourism provider with over 15 years of experience serving international patients.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Türkiye Dental
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Turkey&apos;s leading dental tourism provider with over 15 years
              of experience serving international patients
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <About />

      {/* Why Turkey Section */}
      <WhyTurkey />

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core <span className="text-primary">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Excellence
              </h3>
              <p className="text-gray-600">
                We strive for excellence in every treatment, using the latest
                technology and techniques to deliver outstanding results.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="text-5xl mb-4">💙</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Care</h3>
              <p className="text-gray-600">
                Your comfort and satisfaction are our top priorities. We provide
                personalized care throughout your journey.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Trust</h3>
              <p className="text-gray-600">
                We build lasting relationships based on trust, transparency, and
                honest communication with every patient.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
