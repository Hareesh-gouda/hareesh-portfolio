import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Sentiment Analysis API',
    description: 'Built a sentiment prediction API trained on 3,000+ Amazon reviews. Achieved 88% accuracy using TF-IDF and Logistic Regression. Added modular endpoints for UI integration and chatbot workflows.',
    tech: ['Python', 'Flask', 'NLP'],
    github: '#',
    live: '#'
  },
  {
    title: 'Helmet & Number Plate Detection',
    description: 'Developed a real-time detection system trained on 5,000+ labeled images. Achieved 92% helmet detection and 89% number plate recognition accuracy. Optimized YOLOv5 inference time to under 40ms.',
    tech: ['Machine Learning', 'YOLOv5', 'OpenCV'],
    github: 'https://github.com/Hareesh-gouda/project_final_hnd.git',
    live: '#'
  },
  {
    title: 'Inter College Event Management System',
    description: 'Built an event management portal supporting 50+ registrations. Reduced admin workload by 30% with automated CRUD workflows. Designed a normalized MySQL database for accurate event-student mapping.',
    tech: ['MySQL', 'PHP/Backend', 'Frontend'],
    github: 'https://github.com/Hareesh-gouda/ICEMS.git',
    live: '#'
  },
  {
    title: 'Personal Portfolio Website',
    description: 'Developed a responsive portfolio with optimized rendering. Improved load time by 40% via caching and bundle optimization. Integrated React Router for seamless multi-page navigation.',
    tech: ['React.js', 'Tailwind CSS', 'Vite', 'Netlify'],
    github: '#',
    live: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 w-full max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-16 flex items-center gap-4">
          <span className="text-neon-cyan font-mono text-xl">03.</span> Featured Projects
          <div className="h-[1px] bg-gray-800 flex-grow ml-4"></div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-dark-card border border-gray-800 rounded-2xl overflow-hidden group hover:border-neon-purple/50 transition-all duration-300 relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 rounded-full blur-3xl group-hover:bg-neon-cyan/20 transition-all"></div>
              
              <div className="p-8 h-full flex flex-col relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-lg bg-[#0a0a0a] border border-gray-800 flex items-center justify-center text-neon-purple text-2xl group-hover:border-neon-purple/50 transition-colors">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                  </div>
                  <div className="flex gap-4">
                    <a href={project.github} className="text-gray-400 hover:text-white transition-colors"><FaGithub size={20} /></a>
                    <a href={project.live} className="text-gray-400 hover:text-neon-cyan transition-colors"><FaExternalLinkAlt size={18} /></a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold font-outfit mb-3 text-gray-200 group-hover:text-neon-cyan transition-colors">{project.title}</h3>
                
                <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-3 mt-auto">
                  {project.tech.map((tech, i) => (
                    <li key={i} className="text-xs font-mono text-neon-purple bg-neon-purple/10 px-3 py-1 rounded-full border border-neon-purple/20">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
