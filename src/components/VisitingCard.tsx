import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, Globe } from 'lucide-react';

export default function VisitingCard() {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-900 to-purple-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Our Business Card</h2>
          <p className="text-blue-200">Connect with us for all your tableware needs</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-2">Sri Venkateswara Paper Works</h3>
                <p className="text-blue-100 text-lg">Premium Manufacturing Solutions</p>
                <p className="text-blue-200 text-sm mt-1">Paper Plates • Water Glasses • Tiffin Plates</p>
              </div>
              <div className="text-right">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🍽️</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-6">Contact Information</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Phone className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Phone</p>
                      <a href="tel:+91-9876543210" className="text-blue-600 hover:text-blue-700">
                        +91 6302440601
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <MessageCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">WhatsApp</p>
                      <a 
                        href="https://wa.me/919876543210" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700"
                      >
                        +91 6302440601
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Mail className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Email</p>
                      <a 
                        href="mailto:orders@platemanufacturing.com"
                        className="text-purple-600 hover:text-purple-700"
                      >
                        arjunkatraju789@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-6">Business Details</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Address</p>
                      <p className="text-gray-600 text-sm">
                        Sri Venkateswara Paper works, Namassivayapuram Agraharam,Main Road, Kurichedu (MD) Prakasam (DT) PinCode:523304 <br />
                        Andhra Pradesh, India
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Globe className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Specialization</p>
                      <p className="text-gray-600 text-sm">
                        Custom & Bulk Manufacturing
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-gray-800 mb-2">Our Products</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Paper Plates (All Varieties)</li>
                      <li>• Water Glasses (Small to Bulk)</li>
                      <li>• Tiffin Plates (Traditional & Designer)</li>
                      <li>• Custom Designs Available</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-sm text-gray-600">
                  Quality Manufacturing Since 2024 • Sri Venkateswara Paper Plates
                </p>
                <div className="flex gap-4">
                  <a 
                    href="tel:+91-6302440601"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    Call Now
                  </a>
                  <a 
                    href="https://wa.me/916302440601?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20products"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}