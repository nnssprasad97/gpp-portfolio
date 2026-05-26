import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "Solidity", "Go"]
  },
  {
    title: "Frontend",
    skills: ["React.js", "React Native"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Kafka", "RabbitMQ", "Microservices"]
  },
  {
    title: "AI/ML",
    skills: ["LangChain", "AWS Bedrock", "OpenCV", "PyTorch", "Ollama", "Tesseract", "Hugging Face"]
  },
  {
    title: "Databases",
    skills: ["MongoDB", "Redis", "PostgreSQL"]
  },
  {
    title: "DevOps & Cloud",
    skills: ["Docker", "Kubernetes", "AWS", "Linux", "Git", "Postman"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-background bg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 font-sans text-white">Technical Arsenal</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-primary transition-colors shadow-lg"
            >
              <h3 className="text-xl font-bold text-white mb-4 font-mono">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-3 py-1 bg-[#0D1117] text-gray-300 border border-[#30363d] rounded-md text-sm font-sans"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
