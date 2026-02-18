import React from 'react';
import { Mail, Quote } from 'lucide-react';

export const Founder = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-[#2563EB] mb-3 uppercase tracking-wide">Leadership</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900">
            Meet the Founder
          </h3>
        </div>

        {/* Founder Content */}
        <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-2xl p-8 md:p-12 shadow-lg border border-blue-100">
          <div className="max-w-3xl mx-auto">
            {/* Quote icon */}
            <Quote className="w-12 h-12 text-[#2563EB] opacity-20 mb-6" />

            {/* Name and Title */}
            <div className="mb-8">
              <h4 className="text-3xl font-bold text-gray-900 mb-2">
                Suhail Bhamjee
              </h4>
              <p className="text-lg text-[#2563EB] font-medium">
                Founder & Lead Developer – 8unit Technologies
              </p>
            </div>

            {/* Bio */}
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed mb-8">
              <p>
                8unit Technologies was built with a vision to create impactful digital solutions that solve real business challenges.
              </p>
              <p>
                As Founder and Lead Developer, I focus on delivering high-quality, scalable systems that help businesses operate smarter and grow confidently in a digital world.
              </p>
            </div>

            {/* Contact */}
            <div className="flex items-center gap-3 pt-6 border-t border-gray-200">
              <a
                href="mailto:8unitechnology@gmail.com"
                className="inline-flex items-center gap-2 text-[#2563EB] hover:text-[#1d4ed8] font-medium transition-colors group"
              >
                <div className="w-10 h-10 bg-[#2563EB] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg">8unitechnology@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
