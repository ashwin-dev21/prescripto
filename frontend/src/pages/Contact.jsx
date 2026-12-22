import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <section className='max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-16'>
      {/* Section Header */}
      <div className='text-center text-2xl md:text-3xl text-gray-500 tracking-wide mb-12'>
        <p>
          CONTACT <span className='text-gray-800 font-semibold'>US</span>
        </p>
        <div className='w-16 h-0.5 bg-gray-800 mx-auto mt-3 rounded-full'></div>
      </div>

      {/* Main Content */}
      <div className='flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-16 mb-20'>
        {/* Image Container */}
        <div className='w-full md:w-1/2 max-w-md'>
          <img
            className='w-full rounded-xl shadow-md object-cover'
            src={assets.contact_image}
            alt='Prescripto Office and Healthcare Team'
          />
        </div>

        {/* Contact Details */}
        <div className='w-full md:w-1/2 max-w-md flex flex-col items-start gap-6 text-sm text-gray-600'>
          {/* Office Info */}
          <div className='space-y-3 w-full pb-6 border-b border-gray-200'>
            <h3 className='font-semibold text-lg text-gray-800 uppercase tracking-wider'>
              Our Office
            </h3>
            <p className='text-gray-500 leading-relaxed'>
              1111 Ashwin Street <br />
              Bhaktapur, Nepal
            </p>
            <div className='text-gray-500 space-y-1 pt-1'>
              <p>
                <span className='font-medium text-gray-700'>Tel:</span>{' '}
                <a
                  href='tel:+9771111111111'
                  className='hover:text-gray-900 transition-colors'
                >
                  (111) 111-1111
                </a>
              </p>
              <p>
                <span className='font-medium text-gray-700'>Email:</span>{' '}
                <a
                  href='mailto:ashwin@gmail.com'
                  className='hover:text-gray-900 transition-colors'
                >
                  ashwin@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Careers Info */}
          <div className='space-y-3 w-full'>
            <h3 className='font-semibold text-lg text-gray-800 uppercase tracking-wider'>
              Careers at PRESCRIPTO
            </h3>
            <p className='text-gray-500 leading-relaxed'>
              Learn more about our teams and explore current job openings.
            </p>
            <button
              type='button'
              className='mt-2 border border-gray-900 text-gray-900 px-8 py-3.5 text-sm font-medium rounded-md hover:bg-gray-900 hover:text-white transition-all duration-300 cursor-pointer'
            >
              Explore Jobs
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact