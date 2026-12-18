import React from 'react'
import { assets } from '../assets/assets'

const stats = [
  { value: '10k+', label: 'Active Patients' },
  { value: '250+', label: 'Verified Doctors' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '24/7', label: 'Booking Access' },
]

const features = [
  {
    title: 'Efficiency',
    description:
      'Streamlined appointment scheduling that fits into your busy lifestyle without delays or unnecessary paperwork.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
      </svg>
    ),
  },
  {
    title: 'Convenience',
    description:
      'Connect with a trusted network of verified healthcare professionals and manage records right from your device.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Personalization',
    description:
      'Receive tailored appointment reminders and health insights designed to keep you informed at every step of your care.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
]

const About = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-20">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary bg-primary/10 px-3.5 py-1.5 rounded-full mb-4">
          About Prescripto
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          Modern Healthcare, <span className="text-primary">Simplified</span>
        </h1>
        <p className="mt-3 text-gray-500 text-sm md:text-base leading-relaxed">
          Connecting patients with trusted medical professionals through seamless, secure, and accessible technology.
        </p>
      </div>

      {/* Main Section: Image + Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-16">
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute -inset-2 bg-primary/10 rounded-2xl -z-10 transform -rotate-2" />
            <img
              src={assets.about_image}
              alt="Prescripto Healthcare Team"
              className="w-full h-auto object-cover rounded-xl shadow-md border border-gray-100 bg-white"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6 text-gray-600 text-sm md:text-base leading-relaxed">
          <p>
            Welcome to <span className="font-semibold text-gray-900">Prescripto</span>, your trusted partner in managing healthcare conveniently and efficiently. We understand the challenges of finding the right medical professionals and scheduling timely appointments. Our platform bridges the gap between patients and providers through modern technology and user-centric design.
          </p>
          <p>
            Prescripto simplifies the healthcare experience by streamlining appointment booking, medical record access, and patient-doctor consultations. Whether you are booking your first visit or managing ongoing health routines, we ensure your care management is swift, secure, and transparent.
          </p>

          {/* Vision Callout */}
          <div className="mt-2 p-6 bg-gray-50 border-l-4 border-primary rounded-r-xl">
            <h2 className="text-gray-900 text-lg font-semibold mb-2">Our Vision</h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Our vision at Prescripto is to build a seamless healthcare ecosystem for every user—empowering patients with intuitive digital tools that make high-quality medical guidance accessible whenever and wherever it is needed.
            </p>
          </div>
        </div>
      </div>

      {/* Trust Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 px-6 mb-20 bg-gray-50/80 border border-gray-100 rounded-2xl">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs md:text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
              Our Advantage
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Why Choose <span className="text-primary">Us</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl border border-gray-200 bg-white hover:bg-primary hover:border-primary shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary group-hover:bg-white/20 group-hover:text-white flex items-center justify-center mb-5 transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-white mb-2 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About