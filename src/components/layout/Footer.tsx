import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Twitter,
  Facebook,
  Instagram,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white pt-12 pb-6 px-4 md:px-10 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Image
            src="/assets/images/Layer 1.png"
            alt="Tours to Tuscany Logo"
            width={150}
            height={80}
            className="object-contain"
          />
        </div>

        <hr className="border-gray-600 mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Bike and Rickshaw rental
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Guided Tours of Lucca
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Guided Bike Tour of Lucca
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Trip In The Tuscan Hills
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Transportation With Luxury Cars
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Wine Tours By Bus With Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Home</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-orange-500 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-orange-500 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="hover:text-orange-500 transition-colors"
                >
                  Tour Packages
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Help</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-orange-500 transition-colors"
                >
                  Provicy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-lg font-bold mb-6">Contacts</h4>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#FF8C00] shrink-0" />
                <span>Piazza Napoleone, Lucca, Tuscany</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#FF8C00] shrink-0" />
                <span>+39 346 368 5708</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-[#FF8C00] shrink-0" />
                <span>italiainlimo@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Social Media</h4>
            <div className="flex gap-4">
              <Link
                href="#"
                className="w-10 h-10 bg-[#FF8C00] rounded-full flex items-center justify-center hover:bg-orange-600 transition-all"
              >
                <Twitter size={20} fill="currentColor" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-[#FF8C00] rounded-full flex items-center justify-center hover:bg-orange-600 transition-all"
              >
                <Facebook size={20} fill="currentColor" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-[#FF8C00] rounded-full flex items-center justify-center hover:bg-orange-600 transition-all"
              >
                <Instagram size={20} />
              </Link>
            </div>
          </div>
        </div>

        <hr className="border-gray-600 mb-6" />
        <p className="text-center text-gray-400 text-sm">
          Copyright © 2022. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
