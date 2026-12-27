import React from 'react';
import { assets } from '../assets/assets';

const Header = () => {
  return (
    <header className="flex flex-col md:flex-row flex-wrap bg-primary rounded-2xl px-6 md:px-10 lg:px-20 overflow-hidden shadow-lg">
      {/* Left Side */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-6 py-12 md:py-[10vw] md:mb-5` m-auto text-center md:text-left">
        <h1 className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight w-full">
          Book Appointments <br className="hidden md:block" />
          With Experienced Doctors
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-3 text-white/90 text-sm font-light w-full md:w-auto">
          <img
            className="w-28 object-contain"
            src={assets.group_profiles}
            alt="Group of doctors"
          />
          <p className="max-w-xs">
            Simply browse through our extensive list of trusted doctors and schedule your appointment hassle-free.
          </p>
        </div>

        <a
          href="#speciality"
          className="group flex items-center gap-2 bg-white px-8 py-3.5 rounded-full text-gray-700 font-medium text-sm m-auto md:m-0 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300"
        >
          Book Appointment
          <img
            className="w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            src={assets.arrow_icon}
            alt=""
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Right Side */}
      <div className="md:w-1/2 relative flex items-end">
        <img
          className="w-full md:absolute bottom-0 right-0 h-auto rounded-lg object-contain"
          src={assets.header_img}
          alt="Experienced medical professionals"
        />
      </div>
    </header>
  );
};

export default Header;