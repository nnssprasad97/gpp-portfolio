import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { Parallax } from 'react-scroll-parallax';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-background bg-grid">
      {/* Parallax style background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] z-0 pointer-events-none">
        <Parallax speed={-10}>
          <div className="w-full h-full bg-[#1F6FEB]/5 rounded-full blur-[120px]" />
        </Parallax>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4 font-sans text-white">Let's Connect</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-8"></div>
          
          <p className="text-xl text-gray-400 mb-12 font-sans max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <motion.a
              href="mailto:nnssprasad97@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-8 py-4 bg-primary text-[#0D1117] rounded-md font-bold hover:bg-[#3182ce] transition-colors w-full sm:w-auto justify-center shadow-[0_0_20px_rgba(88,166,255,0.3)] font-mono"
            >
              <FaEnvelope size={24} /> Say Hello
            </motion.a>
            
            <div className="flex gap-6 mt-6 sm:mt-0">
              <motion.a
                href="https://github.com/nnssprasad97"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: '#58A6FF' }}
                className="text-gray-400 hover:text-primary transition-colors p-2"
                aria-label="GitHub"
              >
                <FaGithub size={32} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/nnssprasad"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: '#58A6FF' }}
                className="text-gray-400 hover:text-primary transition-colors p-2"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={32} />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
