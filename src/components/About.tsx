import React from 'react';
import { Target, Eye, Award, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "Pioneering solutions that transform industries and create lasting impact."
    },
    {
      icon: Eye,
      title: "Vision",
      description: "Building a future where technology enhances human potential and possibilities."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering superior quality and results that exceed expectations."
    },
    {
      icon: Lightbulb,
      title: "Creativity",
      description: "Thinking outside the box to solve complex challenges with innovative approaches."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-orange-500">Aavishkar</span><span className="text-blue-600">Verse</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We are a dynamic company committed to driving innovation across education, business consulting, and drone technology. 
            Our mission is to create solutions that empower organizations and individuals to reach their full potential.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <value.icon className="h-10 w-10 text-blue-600 group-hover:text-purple-600 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Choose AavishkarVerse?</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <p className="text-gray-700">Comprehensive expertise across multiple cutting-edge domains</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <p className="text-gray-700">Prepares students for careers in AI, robotics, drones and beyond</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <p className="text-gray-700">Commitment to excellence and customer satisfaction</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-cyan-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <p className="text-gray-700">Future-ready solutions that adapt to evolving needs</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-blue-900 p-8 rounded-2xl shadow-md">
              <h4 className="text-2xl font-bold mb-4 text-white">Our Mission</h4>
              <p className="text-white leading-relaxed">
                To revolutionize how organizations learn, grow, and innovate by providing world-class STEM education solutions, 
                strategic consulting services, and advanced drone technologies that drive meaningful progress and sustainable success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;