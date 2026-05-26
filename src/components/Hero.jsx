import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';

const TypewriterText = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayedText('');
    const intervalId = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(intervalId);
      }
    }, 100);
    return () => clearInterval(intervalId);
  }, [text]);

  return <span>{displayedText}<span className="animate-pulse">_</span></span>;
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-background bg-grid">
      {/* Decorative background elements with Parallax */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 z-0 pointer-events-none">
        <Parallax speed={-15}>
          <div className="w-full h-full bg-primary/10 rounded-full blur-[100px]" />
        </Parallax>
      </div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 z-0 pointer-events-none">
        <Parallax speed={15}>
          <div className="w-full h-full bg-[#1F6FEB]/10 rounded-full blur-[100px]" />
        </Parallax>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 font-sans">
            Hi, I'm <span className="text-primary block mt-2"><TypewriterText text="Naga Satya Sri Prasad Neelam" /></span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6 font-mono font-medium">
            Software Engineer — AI & Full-Stack
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mb-10 font-sans max-w-3xl mx-auto leading-relaxed">
            Building intelligent, scalable systems at the intersection of AI, full-stack engineering, and backend architecture.
          </p>
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 rounded-md bg-primary text-[#0D1117] font-bold text-lg hover:bg-[#3182ce] transition-colors shadow-[0_0_20px_rgba(88,166,255,0.3)] font-mono"
          >
            View My Work
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
