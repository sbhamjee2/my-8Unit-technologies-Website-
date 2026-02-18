import React from 'react';
import { Target, Rocket, Shield } from 'lucide-react';

export const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Focused on delivering practical solutions that drive real business results"
    },
    {
      icon: Rocket,
      title: "Innovation First",
      description: "Leveraging cutting-edge technology to build scalable, future-proof systems"
    },
    {
      icon: Shield,
      title: "Reliable Partner",
      description: "Committed to quality, transparency, and long-term client success"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <h2 className="text-sm font-semibold text-[#2563EB] mb-3 uppercase tracking-wide">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About 8unit Technologies
            </h3>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                8unit Technologies is a modern technology company focused on delivering practical, scalable, and innovative digital solutions.
              </p>
              <p>
                Founded with the goal of helping businesses leverage technology effectively, we design and develop custom software, professional websites, and automation systems that improve efficiency and support long-term growth.
              </p>
              <p className="font-medium text-gray-900">
                We believe in building solutions that make a real difference in how businesses operate and grow.
              </p>
            </div>
          </div>

          {/* Right - Values */}
          <div className="space-y-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 hover:border-[#2563EB] transition-all duration-300 hover:shadow-lg group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#2563EB] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
