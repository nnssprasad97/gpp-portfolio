import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 text-center border-t border-[#30363d] bg-[#090d13]">
      <p className="text-gray-500 text-sm font-mono">
        &copy; {new Date().getFullYear()} Naga Satya Sri Prasad Neelam. Built with React, Tailwind & Framer Motion.
      </p>
    </footer>
  );
};

export default Footer;
