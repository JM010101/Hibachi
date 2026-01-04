import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaFacebook, FaYoutube, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      {/* Contact Banner */}
      <div className="bg-red-600 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white font-semibold text-lg">
              Need Assistance Planning Your Hibachi Experience?
            </p>
            <a
              href="#reserve"
              className="bg-white text-red-600 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo */}
          <div>
            <div className="relative w-24 h-24 mb-4">
              <Image
                src="/Hibachi SoCal (1).png"
                alt="Hibachi SoCal Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#menu" className="text-gray-400 hover:text-red-500 transition-colors">
                  Menus & Packages
                </Link>
              </li>
              <li>
                <Link href="#reserve" className="text-gray-400 hover:text-red-500 transition-colors">
                  Reserve Now
                </Link>
              </li>
              <li>
                <Link href="#gallery" className="text-gray-400 hover:text-red-500 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-gray-400 hover:text-red-500 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#faq" className="text-gray-400 hover:text-red-500 transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="text-gray-400 hover:text-red-500 transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Privacy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="tel:+19513269602" className="hover:text-red-500 transition-colors">
                  (951) 326-9602
                </a>
              </li>
              <li>
                <a href="tel:+19513315821" className="hover:text-red-500 transition-colors">
                  (951) 331-5821
                </a>
              </li>
              <li>
                <a href="mailto:info@hibachisocal.com" className="hover:text-red-500 transition-colors">
                  info@hibachisocal.com
                </a>
              </li>
              <li>
                <a href="#reserve" className="text-red-500 hover:text-red-600 transition-colors">
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-center text-gray-400 mb-4">
            Traveling hibachi chefs serving California weddings, corporate events, and private parties.
          </p>
          <div className="flex justify-center space-x-4 mb-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook size={20} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
              aria-label="YouTube"
            >
              <FaYoutube size={20} />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
              aria-label="TikTok"
            >
              <FaTiktok size={20} />
            </a>
          </div>
          <p className="text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Hibachi SoCal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

