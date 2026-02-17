// sections/Home.jsx (updated for smooth scrolling)
import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaJs, FaHtml5, FaCss3, FaGit, FaArrowDown } from 'react-icons/fa';
import { SiTailwindcss, SiVercel, SiPostman } from 'react-icons/si';

const Home = () => {
  const skills = [
    { name: 'React.js', icon: FaReact, color: 'text-blue-500', level: 90 },
    { name: 'JavaScript', icon: FaJs, color: 'text-yellow-500', level: 85 },
    { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500', level: 95 },
    { name: 'CSS3', icon: FaCss3, color: 'text-blue-600', level: 90 },
    { name: 'Next.js', icon: FaReact, color: 'text-black', level: 75 },
    { name: 'Git', icon: FaGit, color: 'text-orange-600', level: 85 },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500', level: 90 },
    // { name: 'Material UI', icon: SiMaterialui, color: 'text-blue-500', level: 80 },
    { name: 'Vercel', icon: SiVercel, color: 'text-black', level: 85 },
    { name: 'Postman', icon: SiPostman, color: 'text-orange-500', level: 80 },
  ];

  const scrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              React.js Developer
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            Transforming ideas into interactive web experiences
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <button 
              onClick={scrollToAbout}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Explore My Work
            </button>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-white text-gray-700 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 border-2 border-gray-200"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Skills Preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto"
          >
            {skills.slice(0, 5).map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-md"
              >
                <skill.icon className={`text-3xl ${skill.color} mx-auto mb-2`} />
                <p className="text-sm font-medium text-gray-700">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
            onClick={scrollToAbout}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center text-gray-400 hover:text-gray-600"
            >
              <span className="text-sm mb-2">Scroll Down</span>
              <FaArrowDown />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;