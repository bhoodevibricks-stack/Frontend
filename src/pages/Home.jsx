import React from 'react';

function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Welcome to Bhoodevi</h1>
        <p className="text-xl text-slate-700 max-w-3xl mx-auto">
          We craft quality building bricks for modern construction. From traditional clay bricks to innovative eco-friendly solutions, 
          we provide the foundation for your architectural dreams.
        </p>
      </section>

      {/* Brick Types Section */}
      <section>
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Types of Bricks We Offer</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Clay Bricks */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-8 bg-red-600 mx-auto mb-2 rounded-sm"></div>
                <p className="text-red-800 font-medium">Clay Brick</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Clay Bricks</h3>
              <p className="text-slate-600 mb-3">
                Traditional clay bricks known for their durability, thermal insulation, and classic appearance. 
                Perfect for both structural and decorative purposes.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• High compressive strength</li>
                <li>• Excellent thermal properties</li>
                <li>• Weather resistant</li>
                <li>• Available in various colors</li>
              </ul>
            </div>
          </div>

          {/* Concrete Bricks */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-8 bg-gray-600 mx-auto mb-2 rounded-sm"></div>
                <p className="text-gray-800 font-medium">Concrete Brick</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Concrete Bricks</h3>
              <p className="text-slate-600 mb-3">
                Modern concrete bricks offering superior strength and consistency. Ideal for load-bearing walls 
                and high-rise construction projects.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Superior load-bearing capacity</li>
                <li>• Consistent dimensions</li>
                <li>• Cost-effective</li>
                <li>• Low maintenance</li>
              </ul>
            </div>
          </div>

           {/* Interlock bricks Bricks */}
           <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-8 bg-gray-600 mx-auto mb-2 rounded-sm"></div>
                <p className="text-gray-800 font-medium">Interlock Brick</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Interlock Bricks</h3>
              <p className="text-slate-600 mb-3">
                Modern interlock bricks offering superior strength and consistency. Ideal for load-bearing walls 
                and high-rise construction projects.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Superior interlock capacity</li>
                <li>• Consistent dimensions</li>
                <li>• Cost-effective</li>
                <li>• Low maintenance</li>
              </ul>
            </div>
          </div>

          {/* Engineering Bricks */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-8 bg-blue-600 mx-auto mb-2 rounded-sm"></div>
                <p className="text-blue-800 font-medium">Engineering Brick</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Engineering Bricks</h3>
              <p className="text-slate-600 mb-3">
                High-performance bricks designed for demanding applications. Used in foundations, 
                sewers, and areas requiring exceptional strength and water resistance.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Exceptional strength</li>
                <li>• Water resistant</li>
                <li>• Chemical resistant</li>
                <li>• Long service life</li>
              </ul>
            </div>
          </div>

          {/* Eco Bricks */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-8 bg-green-600 mx-auto mb-2 rounded-sm"></div>
                <p className="text-green-800 font-medium">Eco Brick</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Eco-Friendly Bricks</h3>
              <p className="text-slate-600 mb-3">
                Sustainable building materials made from recycled materials and eco-friendly processes. 
                Perfect for green building projects and LEED certification.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Made from recycled materials</li>
                <li>• Lower carbon footprint</li>
                <li>• Energy efficient</li>
                <li>• Sustainable sourcing</li>
              </ul>
            </div>
          </div>

          {/* Fire Bricks */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-8 bg-orange-600 mx-auto mb-2 rounded-sm"></div>
                <p className="text-orange-800 font-medium">Fire Brick</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Fire Bricks</h3>
              <p className="text-slate-600 mb-3">
                Specialized refractory bricks designed to withstand extreme temperatures. 
                Used in fireplaces, furnaces, and industrial applications.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• High temperature resistance</li>
                <li>• Thermal insulation</li>
                <li>• Chemical stability</li>
                <li>• Industrial grade</li>
              </ul>
            </div>
          </div>

          {/* Facing Bricks */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-8 bg-purple-600 mx-auto mb-2 rounded-sm"></div>
                <p className="text-purple-800 font-medium">Facing Brick</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Facing Bricks</h3>
              <p className="text-slate-600 mb-3">
                Premium quality bricks designed for visible surfaces. Available in various textures, 
                colors, and finishes for architectural excellence.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Aesthetic appeal</li>
                <li>• Weather resistant</li>
                <li>• Multiple finishes</li>
                <li>• Architectural grade</li>
              </ul>
            </div>
          </div>
          {/* Ceiling Bricks */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-red-100 to-purple-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-8 bg-red-600 mx-auto mb-2 rounded-sm"></div>
                <p className="text-red-800 font-medium">Ceiling Brick</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Ceiling Bricks</h3>
              <p className="text-slate-600 mb-3">
                Premium quality bricks designed for visible surfaces. Available in various textures, 
                colors, and finishes for architectural excellence.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Aesthetic appeal</li>
                <li>• Weather resistant</li>
                <li>• Multiple finishes</li>
                <li>• Architectural grade</li>
              </ul>
            </div>
          </div>


        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Why Choose Bhoodevi?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏗️</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Quality Assured</h3>
            <p className="text-slate-600 text-sm">All our bricks meet international quality standards and undergo rigorous testing.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Eco-Friendly</h3>
            <p className="text-slate-600 text-sm">Sustainable manufacturing processes and recycled materials where possible.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚚</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Fast Delivery</h3>
            <p className="text-slate-600 text-sm">Quick delivery to your construction site with flexible scheduling options.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💬</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Expert Support</h3>
            <p className="text-slate-600 text-sm">Technical consultation and support from our experienced masonry specialists.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-4">Ready to Build Your Dream Project?</h2>
        <p className="text-xl mb-6 opacity-90">
          Get in touch with us for a free consultation and quote on your brick requirements.
        </p>
        <div className="space-x-4">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Get Quote
          </button>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;


