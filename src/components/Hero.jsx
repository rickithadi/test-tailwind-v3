import React from 'react';

const Hero = () => {
  const {
    heading,
    subheading,
    cta,
    backgroundImage,
    fullText,
  } = {
    heading: 'Example Domain',
    subheading: 'This domain is for use in documentation examples without needing permission. Avoid use in operations.',
    cta: [],
    backgroundImage: '',
    fullText: '# Example Domain This domain is for use in documentation examples without needing permission. Avoid use in operations.',
  };

  return (
    <section className="bg-[#334488] text-[#eeeeee] py-16 px-4 md:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{heading}</h1>
        <p className="text-lg md:text-xl font-sans mb-8">{subheading}</p>
        {cta.length > 0 && (
          <div className="flex flex-col md:flex-row gap-4">
            {cta.map((button, index) => (
              <a
                key={index}
                href={button.url}
                className="inline-block bg-[#eeeeee] text-[#334488] font-sans font-medium py-3 px-6 rounded-md hover:bg-[#d5d5d5] transition-colors duration-300"
              >
                {button.label}
              </a>
            ))}
          </div>
        )}
        {backgroundImage && (
          <div className="mt-12">
            <img
              src={backgroundImage}
              alt="Hero Background"
              className="w-full h-auto rounded-md"
              loading="lazy"
            />
          </div>
        )}
        <div className="mt-12 prose prose-invert font-serif">
          <h1>{heading}</h1>
          <p>{fullText}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;