import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About CropPred</h3>
            <p className="text-gray-300">
              Helping farmers make data-driven decisions for better crop yields and sustainable farming.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/predict" className="text-gray-300 hover:text-white">
                  Predict Crops
                </Link>
              </li>
              <li>
                <Link to="/guide" className="text-gray-300 hover:text-white">
                  Farming Guide
                </Link>
              </li>
              <li>
                <Link to="/weather" className="text-gray-300 hover:text-white">
                  Weather Info
                </Link>
              </li>
              <li>
                <Link to="/market" className="text-gray-300 hover:text-white">
                  Market Prices
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/guide" className="text-gray-300 hover:text-white">
                  Beginner's Guide
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-white">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-white">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Email: support@croppred.com</li>
              <li>Phone: +91 1234567890</li>
              <li>Address: Mumbai, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-700 mt-8 pt-8 text-center text-gray-300">
          <p>© 2025 CropPred. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
