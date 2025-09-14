import React from 'react';

function About() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">About Bhoodevi</h1>
        <p className="text-xl text-slate-700 max-w-3xl mx-auto">
          Building the future, one brick at a time. Founded by Omkar Patil, Bhoodevi is dedicated to 
          providing durable, sustainable masonry products that stand the test of time.
        </p>
      </section>

      {/* Owner Profile */}
      <section className="bg-white rounded-lg shadow-md p-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Owner Image Placeholder */}
          <div className="text-center">
            <div className="w-64 h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">👨‍💼</div>
                <p className="text-blue-800 font-medium">Omkar Patil</p>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Omkar Patil</h2>
            <p className="text-xl text-blue-600 font-semibold mb-2">Founder & CEO</p>
            <p className="text-slate-600">Bhoodevi</p>
          </div>

          {/* Owner Story */}
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Our Founder's Story</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                Omkar Patil, a visionary entrepreneur with over 15 years of experience in the construction 
                industry, founded Bhoodevi with a simple yet powerful mission: to revolutionize the 
                brick manufacturing industry through innovation, quality, and sustainability.
              </p>
              <p>
                Born and raised in a family with deep roots in construction, Omkar developed a passion 
                for building materials at an early age. His journey began as a civil engineer, where he 
                witnessed firsthand the challenges faced by builders in finding reliable, high-quality bricks.
              </p>
              <p>
                After years of research and development, Omkar established Bhoodevi in 2018, combining 
                traditional craftsmanship with modern technology to create bricks that not only meet but 
                exceed industry standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
            </div>
            <p className="text-slate-700 text-center">
              To become the leading provider of sustainable, high-quality building materials, 
              contributing to the creation of durable and beautiful structures that enhance 
              communities and protect our environment for future generations.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-8">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-green-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
            </div>
            <p className="text-slate-700 text-center">
              To provide innovative, eco-friendly brick solutions that empower builders and 
              architects to create sustainable structures while maintaining the highest standards 
              of quality, durability, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Our Core Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💎</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Quality Excellence</h3>
            <p className="text-slate-600 text-sm">
              We never compromise on quality. Every brick undergoes rigorous testing to ensure 
              it meets our high standards.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Sustainability</h3>
            <p className="text-slate-600 text-sm">
              Committed to eco-friendly practices and reducing our environmental footprint 
              through sustainable manufacturing.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Customer First</h3>
            <p className="text-slate-600 text-sm">
              Our customers are at the heart of everything we do. We build lasting relationships 
              based on trust and satisfaction.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔬</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Innovation</h3>
            <p className="text-slate-600 text-sm">
              Continuously researching and developing new technologies to improve our products 
              and manufacturing processes.
            </p>
          </div>
        </div>
      </section>

      {/* Company Journey */}
      <section className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Our Journey</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-blue-600">
              2018
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Company Founded</h3>
            <p className="text-slate-600 text-sm">
              Omkar Patil establishes Bhoodevi with a vision to revolutionize the brick industry.
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-green-600">
              2020
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">First Factory</h3>
            <p className="text-slate-600 text-sm">
              Inauguration of our first state-of-the-art manufacturing facility.
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-purple-600">
              2022
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Market Expansion</h3>
            <p className="text-slate-600 text-sm">
              Expanded operations to serve customers across multiple states.
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-orange-600">
              2024
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Innovation Hub</h3>
            <p className="text-slate-600 text-sm">
              Launched our R&D center for sustainable building materials.
            </p>
          </div>
        </div>
      </section>

      {/* Team & Leadership */}
      <section className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Leadership Team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-1">👨‍💼</div>
                <p className="text-blue-800 font-medium text-sm">Omkar Patil</p>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-1">Omkar Patil</h3>
            <p className="text-blue-600 font-medium mb-2">Founder & CEO</p>
            <p className="text-slate-600 text-sm">
              Visionary leader with 15+ years in construction industry. 
              Expert in sustainable building materials and business strategy.
            </p>
          </div>
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-1">👨‍🔬</div>
                <p className="text-green-800 font-medium text-sm">R&D Head</p>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-1">Technical Excellence</h3>
            <p className="text-green-600 font-medium mb-2">Innovation Team</p>
            <p className="text-slate-600 text-sm">
              Dedicated team of engineers and researchers working on 
              next-generation sustainable building materials.
            </p>
          </div>
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-1">👥</div>
                <p className="text-purple-800 font-medium text-sm">Operations</p>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-1">Operations Team</h3>
            <p className="text-purple-600 font-medium mb-2">Production & Quality</p>
            <p className="text-slate-600 text-sm">
              Skilled workforce ensuring consistent quality and timely 
              delivery of all our products.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
        <p className="text-xl mb-6 opacity-90">
          Partner with us to build a sustainable future with quality bricks that last generations.
        </p>
        <div className="space-x-4">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contact Omkar
          </button>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            Learn More
          </button>
        </div>
      </section>
    </div>
  );
}

export default About;


