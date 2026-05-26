import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-[#090d13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 font-sans text-white">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-2xl bg-gradient-to-tr from-primary to-[#1F6FEB] p-[2px] shadow-2xl">
              <div className="w-full h-full rounded-2xl bg-[#0D1117] flex items-center justify-center overflow-hidden">
                {/* Placeholder for actual photo, using initials for now */}
                <span className="text-8xl font-bold text-gray-800 font-mono">NS</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-sans"
          >
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I'm a final-year B.Tech Information Technology student from Andhra Pradesh, India, passionate about building production-grade software systems.
            </p>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              My work spans autonomous AI assistants, cloud-native backends, computer vision, and blockchain DApps. I hold certifications from MongoDB, Oracle, and LinkedIn Learning, and I've solved 1700+ problems on LeetCode.
            </p>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I actively contribute to open-source and build developer tools that solve real-world problems.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
