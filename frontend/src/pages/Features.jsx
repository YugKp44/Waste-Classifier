import React from 'react';

function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Classification",
      description: "Advanced machine learning algorithms trained on thousands of waste images for accurate categorization.",
      benefits: ["94% accuracy rate", "Instant results", "Continuous learning"]
    },
    {
      icon: "📱",
      title: "Easy to Use",
      description: "Simple drag-and-drop interface that works on any device. No technical knowledge required.",
      benefits: ["Mobile-friendly", "Intuitive design", "Quick upload"]
    },
    {
      icon: "🌱",
      title: "Environmental Impact",
      description: "Help reduce contamination in recycling streams and increase overall recycling efficiency.",
      benefits: ["Reduce waste", "Save resources", "Protect environment"]
    },
    {
      icon: "📊",
      title: "Detailed Analytics",
      description: "Get confidence scores and detailed information about your waste classification results.",
      benefits: ["Confidence scores", "Recycling tips", "Educational content"]
    },
    {
      icon: "🔒",
      title: "Privacy Focused",
      description: "Your images are processed securely and not stored on our servers after classification.",
      benefits: ["No data storage", "Secure processing", "Privacy protection"]
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Get results in seconds with our optimized machine learning models and efficient processing.",
      benefits: ["Sub-second results", "Optimized models", "Real-time feedback"]
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Why Choose 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600"> EcoClassify</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of waste sorting with our cutting-edge AI technology 
            designed to make recycling more accurate and accessible for everyone.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {feature.description}
              </p>

              {/* Benefits */}
              <ul className="space-y-2">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center text-sm text-gray-500">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Sorting Smarter?</h3>
            <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
              Join thousands of users who are already making a positive impact on the environment 
              with our AI-powered waste classification system.
            </p>
            <button className="bg-white text-emerald-600 px-8 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Try It Now - It's Free!
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;