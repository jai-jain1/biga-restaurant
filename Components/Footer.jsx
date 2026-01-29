'use client';
import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-olive-dark text-beige-light">
      {/* Main Footer */}
      <div className="container mx-auto px-6 lg:px-16 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-4xl font-bold mb-4">BIGA</h3>
            <div className="w-16 h-1 bg-accent mb-6"></div>
            <p className="font-sans text-beige-light/70 leading-relaxed mb-6">
              Authentic Italian cuisine in the heart of Kalyan. Where tradition meets passion.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                className="bg-beige-light/10 p-3 hover:bg-accent transition-all hover:scale-110"
>
                <FiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                className="bg-beige-light/10 p-3 hover:bg-accent transition-all hover:scale-110"
              >
                <FiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                className="bg-beige-light/10 p-3 hover:bg-accent transition-all hover:scale-110"
              >
                <FiTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-2xl font-bold mb-6 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3 font-sans">
              <li>
                <a href="#about" className="text-beige-light/70 hover:text-accent transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#menu" className="text-beige-light/70 hover:text-accent transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-beige-light/70 hover:text-accent transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="text-beige-light/70 hover:text-accent transition-colors">
                  Reservations
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-display text-2xl font-bold mb-6 uppercase tracking-wide">
              Opening Hours
            </h4>
            <ul className="space-y-3 font-sans">
              <li className="flex justify-between text-beige-light/70">
                <span>Monday - Sunday</span>
              </li>
              <li className="flex justify-between">
                <span className="text-accent font-semibold">2:00 PM - 11:00 PM</span>
              </li>
              <li className="mt-6 pt-6 border-t border-beige-light/20 text-beige-light/70">
                Walk-ins welcome, but reservations recommended for groups.
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-2xl font-bold mb-6 uppercase tracking-wide">
              Contact
            </h4>
            <ul className="space-y-4 font-sans">
              <li className="flex items-start space-x-3">
                <FiMapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <span className="text-beige-light/70">
                  Kalyan, Maharashtra, India
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <FiPhone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <span className="text-beige-light/70">+91 98765 43210</span>
              </li>
              <li className="flex items-start space-x-3">
                <FiMail className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <span className="text-beige-light/70">hello@bigarestaurant.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-beige-light/20">
        <div className="container mx-auto px-6 lg:px-16 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-sans text-beige-light/50 text-sm">
              © 2025 BIGA Italian Restaurant. All rights reserved.
            </p>
            <div className="flex space-x-6 font-sans text-beige-light/50 text-sm">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}