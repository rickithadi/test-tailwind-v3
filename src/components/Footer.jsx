Here's the React component code for the Footer:

import React from 'react';

const Footer = () => {
  const footerData = {
    text: '',
    links: [
      {
        text: 'Learn more',
        href: 'https://iana.org/domains/example',
        internal: false,
      },
    ],
    html: '',
  };

  return (
    <footer className="bg-[#334488] text-[#eeeeee] py-10 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-base font-[Times, system-ui] mb-4 md:mb-0">
            {footerData.text}
          </p>
          <a
            href={footerData.links[0].href}
            target={footerData.links[0].internal ? '_self' : '_blank'}
            rel="noopener noreferrer"
            className="bg-[#eeeeee] text-[#334488] font-[Times, system-ui] text-base px-4 py-2 rounded-md hover:bg-[#d4d4d4] transition-colors duration-300"
          >
            {footerData.links[0].text}
          </a>
        </div>
        <div
          className="mt-8 text-base font-[Times, system-ui]"
          dangerouslySetInnerHTML={{ __html: footerData.html }}
        />
      </div>
    </footer>
  );
};

export default Footer;