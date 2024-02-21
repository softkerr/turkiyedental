import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dental Health Blog | Türkiye Dental",
  description:
    "Read expert articles and tips about dental health, treatments, and dental tourism in Turkey.",
};

export default function BlogPage() {
  const blogPosts = [
    {
      title: "Complete Guide to Dental Implants in Turkey",
      excerpt:
        "Everything you need to know about getting dental implants in Turkey, including costs, procedures, and what to expect.",
      date: "December 15, 2024",
      category: "Dental Implants",
      readTime: "8 min read",
    },
    {
      title: "Why Turkey is the Best Destination for Dental Tourism",
      excerpt:
        "Discover why thousands of patients choose Turkey for their dental treatments and how you can save up to 70%.",
      date: "December 10, 2024",
      category: "Dental Tourism",
      readTime: "6 min read",
    },
    {
      title: "Veneers vs. Crowns: Which is Right for You?",
      excerpt:
        "Learn the differences between veneers and crowns to make an informed decision about your dental treatment.",
      date: "December 5, 2024",
      category: "Cosmetic Dentistry",
      readTime: "5 min read",
    },
    {
      title: "How to Maintain Your Dental Implants",
      excerpt:
        "Essential tips and best practices for caring for your dental implants to ensure they last a lifetime.",
      date: "November 28, 2024",
      category: "Dental Care",
      readTime: "7 min read",
    },
    {
      title: "The All-on-4 Dental Implant Procedure Explained",
      excerpt:
        "A comprehensive guide to the All-on-4 dental implant procedure, benefits, and what to expect.",
      date: "November 20, 2024",
      category: "Dental Implants",
      readTime: "10 min read",
    },
    {
      title: "Planning Your Dental Tourism Trip to Turkey",
      excerpt:
        "A step-by-step guide to planning your dental treatment trip to Turkey, including travel tips and what to see.",
      date: "November 15, 2024",
      category: "Travel Guide",
      readTime: "9 min read",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Dental Health Blog
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Expert articles, tips, and guides about dental health and dental
              tourism
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <div className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center">
                <div className="text-8xl">🌟</div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="inline-block text-xs font-semibold text-accent uppercase mb-3">
                  Featured Article
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  The Ultimate Guide to Dental Tourism in Turkey
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Everything you need to know about planning your dental
                  treatment journey to Turkey, including costs, procedures,
                  travel tips, and what to expect during your visit.
                </p>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-gray-500">
                    December 20, 2024
                  </span>
                  <span className="text-sm text-gray-500">12 min read</span>
                </div>
                <Link
                  href="#"
                  className="inline-block bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors text-center"
                >
                  Read Full Article
                </Link>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-12 flex flex-wrap gap-3 justify-center">
            {[
              "All",
              "Dental Implants",
              "Dental Tourism",
              "Cosmetic Dentistry",
              "Dental Care",
              "Travel Guide",
            ].map((cat) => (
              <button
                key={cat}
                className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                  cat === "All"
                    ? "bg-primary text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
              >
                {/* Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                  <div className="text-6xl">📝</div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-accent uppercase">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary transition-colors cursor-pointer">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.date}</span>
                    <Link
                      href="#"
                      className="text-primary hover:text-primary-dark font-semibold text-sm flex items-center gap-1"
                    >
                      Read More
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Placeholder */}
          <div className="mt-12 flex justify-center items-center gap-2">
            <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-semibold hover:bg-gray-100 border border-gray-300">
              ← Previous
            </button>
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-primary text-white rounded-lg font-semibold">
                1
              </button>
              <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-semibold hover:bg-gray-100 border border-gray-300">
                2
              </button>
              <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-semibold hover:bg-gray-100 border border-gray-300">
                3
              </button>
              <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-semibold hover:bg-gray-100 border border-gray-300">
                ...
              </button>
              <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-semibold hover:bg-gray-100 border border-gray-300">
                10
              </button>
            </div>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-lg font-semibold hover:bg-gray-100 border border-gray-300">
              Next →
            </button>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular <span className="text-primary">Topics</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { topic: "Dental Implants", count: 24 },
              { topic: "Veneers", count: 18 },
              { topic: "Teeth Whitening", count: 15 },
              { topic: "Smile Makeover", count: 12 },
              { topic: "All-on-4", count: 10 },
              { topic: "Crowns", count: 8 },
              { topic: "Travel Tips", count: 14 },
              { topic: "Cost Savings", count: 20 },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 hover:bg-primary hover:text-white transition-colors rounded-lg p-4 text-center cursor-pointer group"
              >
                <div className="font-semibold mb-1">{item.topic}</div>
                <div className="text-sm text-gray-600 group-hover:text-gray-200">
                  {item.count} articles
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Stay Updated with Our Newsletter
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Get the latest dental health tips and special offers delivered to
            your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-lg text-gray-900 flex-1 max-w-md"
            />
            <button className="bg-accent hover:bg-accent-dark text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
