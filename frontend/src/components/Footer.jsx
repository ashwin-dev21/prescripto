import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-50/60 text-slate-600">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 md:px-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-14 text-sm sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Left Section */}
          <div className="space-y-4 lg:col-span-5">
            <img className="w-32 h-auto" src={assets.logo} alt="logo" />
            <p className="max-w-sm leading-6 text-slate-500">
              Trusted healthcare guidance, seamless appointment booking, and
              patient-first care designed to keep your health journey simple.
            </p>
          </div>

          {/* Middle Section */}
          <div className="lg:col-span-4">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
              Company
            </p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href="#top" className="transition hover:text-blue-600">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-blue-600">
                  About Us
                </a>
              </li>
              <li>
                <a href="#privacy" className="transition hover:text-blue-600">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-blue-600">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Right Section */}
          <div className="lg:col-span-3">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
              Contact Us
            </p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="mailto:Ashwin@Khadka.com"
                  className="transition hover:text-blue-600"
                >
                  Ashwin@Khadka.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="transition hover:text-blue-600"
                >
                  +1 234 567 890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
          Copyright {new Date().getFullYear()} © Medmandu. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;