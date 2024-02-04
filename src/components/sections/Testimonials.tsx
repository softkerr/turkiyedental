"use client";

import { useState } from "react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "United Kingdom",
      treatment: "Dental Implants",
      rating: 5,
      text: "Amazing experience! The quality of care was exceptional and the cost was 60% less than in the UK. The dentists were highly professional and spoke perfect English.",
      image: "👩",
    },
    {
      name: "Michael Schmidt",
      country: "Germany",
      treatment: "Smile Makeover",
      rating: 5,
      text: "I got a complete smile makeover and couldn't be happier with the results. The clinic was modern, clean, and the staff made me feel very comfortable throughout the process.",
      image: "👨",
    },
    {
      name: "Emma Davis",
      country: "USA",
      treatment: "Veneers",
      rating: 5,
      text: "The veneers look absolutely natural! I saved thousands of dollars and got to visit beautiful Istanbul. The whole experience exceeded my expectations.",
      image: "👱‍♀️",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our <span className="text-primary">Patients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Read testimonials from thousands of satisfied patients from around
            the world
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">
                {testimonials[activeIndex].image}
              </div>
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-xl text-gray-700 italic mb-6">
                &ldquo;{testimonials[activeIndex].text}&rdquo;
              </p>
              <h3 className="text-2xl font-bold text-gray-900">
                {testimonials[activeIndex].name}
              </h3>
              <p className="text-gray-600">
                {testimonials[activeIndex].country} •{" "}
                {testimonials[activeIndex].treatment}
              </p>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === activeIndex ? "bg-primary" : "bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl mb-2">🏆</div>
            <div className="font-semibold text-gray-900">ISO Certified</div>
          </div>
          <div>
            <div className="text-3xl mb-2">✅</div>
            <div className="font-semibold text-gray-900">
              European Standards
            </div>
          </div>
          <div>
            <div className="text-3xl mb-2">🛡️</div>
            <div className="font-semibold text-gray-900">Lifetime Warranty</div>
          </div>
          <div>
            <div className="text-3xl mb-2">⭐</div>
            <div className="font-semibold text-gray-900">5-Star Reviews</div>
          </div>
        </div>
      </div>
    </section>
  );
}
