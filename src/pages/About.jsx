// sections/About.jsx
import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  FaReact, FaJs, FaHtml5, FaCss3, FaGit, 
  FaCode, FaLaptopCode, FaRocket, FaUsers,
  FaAward, FaBriefcase, FaGraduationCap 
} from 'react-icons/fa';
import { 
  SiTailwindcss,
   SiVercel, 
  SiPostman, SiNextdotjs, SiTypescript,
  SiRedux, SiFirebase 
} from 'react-icons/si';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skills = [
    { name: 'React.js', icon: FaReact, color: 'text-blue-500', level: 90, category: 'frontend' },
    { name: 'JavaScript', icon: FaJs, color: 'text-yellow-500', level: 85, category: 'frontend' },
    { name: 'Next.js', icon: SiNextdotjs, color: 'text-black', level: 75, category: 'frontend' },
    { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600', level: 70, category: 'frontend' },
    { name: 'Redux', icon: SiRedux, color: 'text-purple-600', level: 80, category: 'frontend' },
    { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500', level: 95, category: 'frontend' },
    { name: 'CSS3', icon: FaCss3, color: 'text-blue-600', level: 90, category: 'frontend' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500', level: 90, category: 'styling' },
    // { name: 'Material UI', icon: SiMaterialui, color: 'text-blue-500', level: 80, category: 'styling' },
    { name: 'Git', icon: FaGit, color: 'text-orange-600', level: 85, category: 'tools' },
    { name: 'Vercel', icon: SiVercel, color: 'text-black', level: 85, category: 'tools' },
    { name: 'Postman', icon: SiPostman, color: 'text-orange-500', level: 80, category: 'tools' },
    { name: 'Firebase', icon: SiFirebase, color: 'text-yellow-600', level: 70, category: 'backend' },
  ];

  const experiences = [
    {
      year: '2026 - Present',
      title: 'React.js Developer',
      company: 'Avatara Technobiz LLP',
      description: 'Developing modern web applications using React.js and related technologies. Collaborating with cross-functional teams to deliver high-quality solutions.',
      icon: FaBriefcase
    },
   
  ];

  const achievements = [
    { icon: FaAward, count: '5+', label: 'Projects Completed' },
    { icon: FaUsers, count: '10+', label: 'Happy Clients' },
    { icon: FaRocket, count: '2+', label: 'Years Experience' },
    { icon: FaCode, count: '5000+', label: 'Hours Coding' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get to know the developer behind the code
          </p>
        </motion.div>

        {/* Profile Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center sticky top-24">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-white p-1">
                  <img 
                    src="https://via.placeholder.com/150" 
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Vijay Patil</h3>
              <p className="text-blue-600 mb-4">React.js Developer</p>
              <div className="flex justify-center space-x-3 mb-6">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">1+ Year Exp</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">10+ Projects</span>
              </div>
              <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                Download Resume
              </button>
            </div>
          </motion.div>

          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <FaLaptopCode className="text-blue-600 mr-2" />
                Who I Am
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                I'm a passionate React.js developer with 1+ year of experience in building 
                modern, responsive web applications. I love creating intuitive user interfaces 
                and solving complex problems with clean, efficient code.
              </p>
              
              <p className="text-gray-600 leading-relaxed mb-8">
                My journey in web development started with a curiosity for how websites work, 
                and it has evolved into a full-fledged career. I'm constantly learning and 
                adapting to new technologies to stay at the forefront of web development.
              </p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold">Surat, Gujarat</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold">patilvijay98611@gmail.com</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Availability</p>
                  <p className="font-semibold text-green-600">Open to work</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Preferred</p>
                  <p className="font-semibold">Remote / Hybrid / On Site</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievements Counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
            >
              <item.icon className="text-3xl text-blue-600 mx-auto mb-3" />
              <h4 className="text-2xl font-bold text-gray-800">{item.count}</h4>
              <p className="text-gray-600">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-16"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Technical Skills</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Frontend Skills */}
            <div>
              <h4 className="font-semibold mb-4 text-lg">Frontend Development</h4>
              <div className="space-y-4">
                {skills.filter(s => s.category === 'frontend').map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="flex items-center">
                        <skill.icon className={`mr-2 ${skill.color}`} />
                        {skill.name}
                      </span>
                      <span className="text-gray-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.1 * index }}
                        className={`h-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Skills */}
            <div>
              <h4 className="font-semibold mb-4 text-lg">Styling & Tools</h4>
              <div className="space-y-4">
                {skills.filter(s => s.category !== 'frontend').map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="flex items-center">
                        <skill.icon className={`mr-2 ${skill.color}`} />
                        {skill.name}
                      </span>
                      <span className="text-gray-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.1 * index }}
                        className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Work Experience</h3>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 * index }}
                className="flex flex-col md:flex-row gap-4 p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="md:w-48">
                  <span className="text-blue-600 font-semibold">{exp.year}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <exp.icon className="text-blue-600 mr-2" />
                    <h4 className="text-lg font-bold">{exp.title}</h4>
                  </div>
                  <p className="text-gray-600 mb-2">{exp.company}</p>
                  <p className="text-gray-500">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;