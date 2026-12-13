import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-20 bg-white text-slate-600">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-10 py-12 text-sm lg:grid-cols-[1.35fr_1.65fr] lg:gap-12">
          {/* Left: Logo & Healthcare Description */}
          <div className="space-y-4">
            <img
              src={assets.logo}
              alt="Prescripto"
              className="h-9 w-auto object-contain"
            />
            <p className="max-w-sm text-sm leading-6 text-slate-500">
              Trusted healthcare guidance, seamless appointment booking, and
              patient-first care designed to keep your health journey simple.
            </p>
          </div>

          {/* Right: 3 Link Columns (Company, Legal, Contact Us) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-10">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-900">
                Company
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>
                  <a href="#top" className="transition hover:text-indigo-600">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition hover:text-indigo-600">
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#privacy"
                    className="transition hover:text-indigo-600"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="transition hover:text-indigo-600"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-900">
                Legal
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>
                  <a
                    href="#privacy"
                    className="transition hover:text-indigo-600"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#terms" className="transition hover:text-indigo-600">
                    Terms
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-900">
                Contact Us
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>
                  <a
                    href="mailto:Ashwin@Khadka.com"
                    className="transition hover:text-indigo-600"
                  >
                    AshwinKhadka
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+1234567890"
                    className="transition hover:text-indigo-600"
                  >
                    +1 234 567 890
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
          Copyright {new Date().getFullYear()} © Medmandu. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;