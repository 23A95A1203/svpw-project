import React from 'react';
import { Award, Users, Truck, Leaf } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About PlateWorks</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With years of experience in tableware manufacturing, we've built our reputation on quality, 
            reliability, and customer satisfaction.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded with a vision to provide high-quality, eco-friendly tableware solutions, PlateWorks 
              has grown from a small local business to a trusted manufacturer serving customers across the region.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We specialize in custom designs, bulk orders, and maintaining the highest standards of quality 
              in every product we manufacture. From traditional beetle leaf patterns to modern designer plates, 
              we cater to all your tableware needs.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-3xl font-bold text-blue-600">1000+</p>
                <p className="text-gray-600">Happy Customers</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-3xl font-bold text-blue-600">50+</p>
                <p className="text-gray-600">Product Designs</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://res.cloudinary.com/dqmfyxz4b/image/upload/v1755102100/qq4bkp7zcfbtcawsfldm.jpg" 
              alt="Manufacturing Process"
              className="rounded-xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-xl"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <Award className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Premium Quality</h4>
            <p className="text-gray-600 text-sm">
              Every product meets our strict quality standards and customer expectations.
            </p>
          </div>
          
          <div className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Custom Solutions</h4>
            <p className="text-gray-600 text-sm">
              Tailored designs and quantities to meet your specific requirements.
            </p>
          </div>
          
          <div className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <Truck className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Fast Delivery</h4>
            <p className="text-gray-600 text-sm">
              Efficient logistics and on-time delivery for all orders, big or small.
            </p>
          </div>
          
          <div className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <Leaf className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Eco-Friendly</h4>
            <p className="text-gray-600 text-sm">
              Sustainable materials and environmentally responsible manufacturing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}