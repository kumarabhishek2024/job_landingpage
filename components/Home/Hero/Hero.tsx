import React from 'react'
import Image from 'next/image'
import JobSearchBox from './JobSearchBox'

function Hero() {
  return (
    <div className="relative w-full h-screen flex items-center justify-center">
      <div className="w-[90%] md:w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 items-center gap-10">

        {/* Text content */}
        <div data-aos="fade-right">
          <h1 className="text-3xl sm:text-6xl font-bold max-w-2xl">
            Join us & Explore Thousands of Jobs
          </h1>
          <p className="mt-4 text-sm sm:text-lg font-medium">
            Finds Jobs, Employment & Career Opportunities
          </p>

          <JobSearchBox />

          {/* Popular search */}
          <div className="text-base font-semibold text-gray-700 dark:text-gray-300 mt-6 flex items-center space-x-6">
            <span>Popular Searches :</span>
            <span className="text-sm text-gray-700 dark:text-gray-300 font-light">
              Designer, Developer, Web, IOS, PHP, Engineer
            </span>
          </div>
        </div>

        {/* Image content */}
        <div data-aos="fade-left" data-aos-delay="150" className="mx-auto hidden  lg:block">
          <Image src="/images/hero.png" alt="hero" width={900} height={900} />
        </div>
      </div>
    </div>
  )
}

export default Hero
