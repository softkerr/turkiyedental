export default function WhyTurkey() {
  const reasons = [
    {
      title: "Save Up to 70%",
      description: "Quality dental care at a fraction of Western prices",
      icon: "💰",
    },
    {
      title: "Expert Dentists",
      description: "Internationally certified specialists",
      icon: "👨‍⚕️",
    },
    {
      title: "Latest Technology",
      description: "State-of-the-art equipment and techniques",
      icon: "🔬",
    },
    {
      title: "Beautiful Destination",
      description: "Combine treatment with a memorable vacation",
      icon: "🏖️",
    },
    {
      title: "No Waiting Lists",
      description: "Quick appointment scheduling",
      icon: "⏰",
    },
    {
      title: "English Speaking",
      description: "Staff fluent in multiple languages",
      icon: "🗣️",
    },
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose Turkey for Dental Care?
          </h2>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto">
            Turkey has become the world&apos;s leading destination for dental
            tourism, offering exceptional quality at affordable prices
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-colors"
            >
              <div className="text-5xl mb-4">{reason.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{reason.title}</h3>
              <p className="text-gray-100">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
              500K+
            </div>
            <div className="text-gray-200">Annual Dental Tourists</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
              70%
            </div>
            <div className="text-gray-200">Cost Savings</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
              100+
            </div>
            <div className="text-gray-200">Expert Dentists</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
              98%
            </div>
            <div className="text-gray-200">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
