import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-200/90 bg-white text-slate-600">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        {/* Main Content: Brand Left + 2-Column Nav Right */}
        <div className="flex flex-col justify-between gap-10 py-12 md:flex-row md:items-start md:gap-12">
          {/* Left: Brand & Short Description */}
          <div className="max-w-xs space-y-3.5">
            <img
              className="h-7 w-auto"
              src={assets.logo}
              alt="Prescripto logo"
            />
            <p className="text-sm leading-relaxed text-slate-500">
              Trusted healthcare guidance, seamless appointment booking, and
              patient-first care designed to keep your health journey simple.
            </p>
          </div>

          {/* Right: Two Clean Columns */}
          <div className="grid grid-cols-2 gap-12 sm:gap-16 text-sm">
            <div>
              <p className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-slate-900">
                Company
              </p>
              <ul className="space-y-2.5 text-slate-600">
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
              <p className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-slate-900">
                Get in Touch
              </p>
              <ul className="space-y-2.5 text-slate-600">
                <li>
                  <a
                    href="tel:+1234567890"
                    className="transition hover:text-indigo-600"
                  >
                    +1 234 567 890
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:Ashwin@Khadka.com"
                    className="transition hover:text-indigo-600"
                  >
                    Ashwin@Khadka.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-100 py-5 text-xs text-slate-400 sm:flex-row">
          <p>
            Copyright {new Date().getFullYear()} © Medmandu. All rights
            reserved.
          </p>
          <p>Made with care for patients</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;