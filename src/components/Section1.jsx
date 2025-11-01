import React from 'react';

const Section1 = () => {
  return (
    <section className="bg-[#eeeeee] py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#334488] mb-4 md:text-5xl">
              Example Domain
            </h1>
            <p className="text-lg text-[#334488] mb-6">
              This domain is for use in documentation examples without needing
              permission. Avoid use in operations.
            </p>
            <a
              href="https://iana.org/domains/example"
              className="inline-block bg-[#334488] text-[#eeeeee] font-medium py-3 px-6 rounded-md hover:bg-[#2a3770] transition-colors duration-300"
            >
              Learn more
            </a>
          </div>
          <div className="hidden md:block"></div>
        </div>
      </div>
    </section>
  );
};

export default Section1;