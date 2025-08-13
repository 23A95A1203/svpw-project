import React from "react";
import { contactInfo } from "../data/contactInfo";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8">

          {/* Company Info */}
          <div>
            <h2 className="text-xl font-bold text-white mb-2">PlateWorks</h2>
            <p className="text-sm">
              Your trusted partner for premium paper plates, water glasses, and tiffin plates. Quality manufacturing with custom solutions.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Products</h3>
            <ul className="space-y-1 text-sm">
              <li>Paper Plates</li>
              <li>Water Glasses</li>
              <li>Tiffin Plates</li>
              <li>Custom Designs</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Services</h3>
            <ul className="space-y-1 text-sm">
              <li>Bulk Manufacturing</li>
              <li>Custom Designs</li>
              <li>Fast Delivery</li>
              <li>Quality Assurance</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <FaPhoneAlt className="text-green-400" />
                <span>{contactInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <FaWhatsapp className="text-green-500" />
                <a href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-purple-400" />
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm">
          © {new Date().getFullYear()} PlateWorks. All rights reserved. | Quality Manufacturing Since 2024
        </div>
      </div>
    </footer>
  );
};

export default Footer;
