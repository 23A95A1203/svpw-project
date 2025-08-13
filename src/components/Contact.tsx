import React from 'react';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to place an order or have questions about our products? We're here to help.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-gray-800 rounded-xl">
            <Phone className="h-12 w-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Call Us</h3>
            <a 
              href="tel:+91-6302440601"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              +91-6302440601
            </a>
          </div>
          
          <div className="text-center p-6 bg-gray-800 rounded-xl">
            <MessageCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">WhatsApp</h3>
            <a 
              href="https://wa.me/916302440601"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 transition-colors"
            >
              Chat with Us
            </a>
          </div>
          
          <div className="text-center p-6 bg-gray-800 rounded-xl">
            <Mail className="h-12 w-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <a 
              href="mailto:arjunkatraju789@gmail.com"
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              arjunkatraju789@gmail.com
            </a>
          </div>
          
          <div className="text-center p-6 bg-gray-800 rounded-xl">
            <MapPin className="h-12 w-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
            <p className="text-gray-300 text-sm">
              Sri Venkateswara Paper works, Namassivayapuram Agraharam,Main Road, Kurichedu (MD) Prakasam (DT) PinCode:523304 <br />
                        Andhra Pradesh, India
            </p>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-blue-400">Monday - Saturday</h4>
              <p className="text-gray-300">9:00 AM - 6:00 PM</p>
            </div>
            <div>
              <h4 className="font-semibold text-blue-400">Saturday</h4>
              <p className="text-gray-300">9:00 AM - 4:00 PM</p>
            </div>
            <div>
              <h4 className="font-semibold text-blue-400">Sunday</h4>
              <p className="text-gray-300">Closed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}