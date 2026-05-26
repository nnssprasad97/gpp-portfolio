import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'Zenith',
    description: 'Autonomous AI assistant for intelligent task execution and multimodal workflows.',
    tech: ['React', 'Node.js', 'Python', 'TypeScript', 'MongoDB', 'Docker', 'LangChain', 'AWS Bedrock', 'Claude', 'Gemini', 'OpenCV', 'Tesseract'],
    github: 'https://github.com/nnssprasad97/zenith',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Personalized AI Learning Assistant',
    description: 'AI-powered Telegram bot that delivers personalized learning content using local LLMs.',
    tech: ['Docker', 'Telegram Bot API', 'Ollama', 'OpenClaw', 'Shell'],
    github: 'https://github.com/nnssprasad97/personalized-ai-learning-assistant',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Collaborative Document Store',
    description: 'Production-ready collaborative wiki backend with full-text search, JWT auth, and REST API.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Docker', 'JWT', 'JavaScript'],
    github: 'https://github.com/nnssprasad97/collaborative-document-store',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Multi-Class Image Classifier',
    description: 'End-to-end image classifier using transfer learning on CIFAR-10 dataset.',
    tech: ['Python', 'PyTorch', 'MobileNetV2', 'Docker', 'Transfer Learning'],
    github: 'https://github.com/nnssprasad97/multi_class_image_classifier',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'AI Micro-Expression Analyser',
    description: 'Computer vision system for real-time facial micro-expression detection and analysis.',
    tech: ['Python', 'OpenCV', 'Machine Learning'],
    github: 'https://github.com/nnssprasad97/ai-microexpression-analyser',
    image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=600&auto=format&fit=crop'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-[#090d13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 font-sans text-white">Featured Work</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-[#161b22] rounded-2xl overflow-hidden border border-[#30363d] hover:border-primary transition-colors group flex flex-col shadow-lg"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 text-white font-mono">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-grow text-sm font-sans">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono font-semibold px-2 py-1 bg-[#0D1117] border border-[#30363d] rounded-md text-primary">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-300 hover:text-primary transition-colors font-mono">
                    <FaGithub size={18} /> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
