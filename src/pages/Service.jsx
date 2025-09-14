import React from 'react';

function Service() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Brick Services</h1>
        <p className="text-xl text-slate-700 max-w-3xl mx-auto">
          From consultation to delivery, we provide comprehensive brick solutions for all your construction needs. 
          Our expert team ensures quality, reliability, and satisfaction in every project.
        </p>
      </section>

      {/* Core Services */}
      <section>
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Core Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Consultation Service */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">💬</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Expert Consultation</h3>
            <p className="text-slate-600 mb-4">
              Get professional advice on brick selection, project planning, and technical specifications 
              from our experienced masonry specialists.
            </p>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Project assessment</li>
              <li>• Material selection</li>
              <li>• Technical specifications</li>
              <li>• Cost optimization</li>
            </ul>
          </div>

          {/* Sourcing Service */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Custom Brick Sourcing</h3>
            <p className="text-slate-600 mb-4">
              We source the perfect bricks for your project, whether you need standard sizes, 
              custom dimensions, or specialty materials.
            </p>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Bulk ordering</li>
              <li>• Custom dimensions</li>
              <li>• Specialty materials</li>
              <li>• Quality assurance</li>
            </ul>
          </div>

          {/* Delivery Service */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🚚</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Reliable Delivery</h3>
            <p className="text-slate-600 mb-4">
              Timely delivery to your construction site with careful handling and flexible scheduling 
              to match your project timeline.
            </p>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• On-site delivery</li>
              <li>• Flexible scheduling</li>
              <li>• Careful handling</li>
              <li>• Real-time tracking</li>
            </ul>
          </div>

          {/* Installation Support */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🛠️</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Installation Support</h3>
            <p className="text-slate-600 mb-4">
              Professional installation services and on-site support to ensure your brickwork 
              meets the highest standards of quality and craftsmanship.
            </p>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Professional installation</li>
              <li>• Quality control</li>
              <li>• On-site supervision</li>
              <li>• Warranty support</li>
            </ul>
          </div>

          {/* Maintenance Service */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🔧</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Maintenance & Repair</h3>
            <p className="text-slate-600 mb-4">
              Ongoing maintenance services and repair solutions to keep your brick structures 
              looking beautiful and performing optimally for years to come.
            </p>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Regular inspections</li>
              <li>• Repointing services</li>
              <li>• Damage repair</li>
              <li>• Preventive maintenance</li>
            </ul>
          </div>

          {/* Quality Testing */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-500">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🧪</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Quality Testing</h3>
            <p className="text-slate-600 mb-4">
              Comprehensive testing and quality assurance to ensure all bricks meet 
              international standards and your project requirements.
            </p>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Strength testing</li>
              <li>• Durability analysis</li>
              <li>• Weather resistance</li>
              <li>• Compliance verification</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Brick Types We Handle */}
      <section className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Brick Types We Handle</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Traditional Bricks */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">🧱</span>
              Traditional Bricks
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Clay Bricks</span>
                <span className="text-sm text-slate-600">Red, Brown, Yellow</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Sand Lime Bricks</span>
                <span className="text-sm text-slate-600">White, Light Gray</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Fly Ash Bricks</span>
                <span className="text-sm text-slate-600">Gray, Light Weight</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Concrete Bricks</span>
                <span className="text-sm text-slate-600">Gray, Various Sizes</span>
              </div>
            </div>
          </div>

          {/* Specialty Bricks */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">⭐</span>
              Specialty Bricks
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Engineering Bricks</span>
                <span className="text-sm text-slate-600">High Strength</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Fire Bricks</span>
                <span className="text-sm text-slate-600">Heat Resistant</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Facing Bricks</span>
                <span className="text-sm text-slate-600">Aesthetic Grade</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="font-medium">Eco Bricks</span>
                <span className="text-sm text-slate-600">Sustainable</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section>
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Our Service Process</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold text-blue-600">
              1
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Consultation</h3>
            <p className="text-slate-600 text-sm">Initial meeting to understand your project requirements and specifications.</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold text-green-600">
              2
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Planning</h3>
            <p className="text-slate-600 text-sm">Detailed project planning, material selection, and cost estimation.</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold text-purple-600">
              3
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Execution</h3>
            <p className="text-slate-600 text-sm">Quality material sourcing, delivery, and professional installation.</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold text-orange-600">
              4
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Support</h3>
            <p className="text-slate-600 text-sm">Ongoing maintenance, warranty support, and customer service.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-xl mb-6 opacity-90">
          Contact us today for a free consultation and quote on your brick project.
        </p>
        <div className="space-x-4">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Request Quote
          </button>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            Schedule Consultation
          </button>
        </div>
      </section>
    </div>
  );
}

export default Service;


