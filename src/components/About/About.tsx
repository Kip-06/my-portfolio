import React from 'react'
import { motion } from 'framer-motion'

const About: React.FC = () => {
  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  const bioVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: i * 0.2 },
    }),
  }

  const progressVariants = {
    hidden: { width: 0 },
    visible: (percent: number) => ({
      width: `${percent}%`,
      transition: { duration: 1, ease: 'easeOut' },
    }),
  }

  const dividerVariants = {
    hidden: { width: 0 },
    visible: { width: '100%', transition: { duration: 1, delay: 0.4 } },
  }

  const skills = [
    { name: 'HTML & CSS', percent: 90, icon: '🌐' },
    { name: 'React & TypeScript', percent: 80, icon: '⚛️' },
    { name: 'JavaScript', percent: 85, icon: '📜' },
    { name: 'Tailwind CSS', percent: 75, icon: '🎨' },
    { name: 'Node.js', percent: 70, icon: '🖥️' },
    { name: 'Python', percent: 65, icon: '🐍' },
  ]

  return (
    <section
      id="about"
      className="py-16 bg-cover bg-center relative"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      {/* Overlay to improve readability */}
      <div className="absolute inset-0 bg-gray-900 bg-opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl font-bold text-center text-white"
          variants={headingVariants}
          initial="hidden"
          animate="visible"
        >
          About Me
        </motion.h2>
        <motion.p
          className="mt-6 text-lg text-gray-200 max-w-2xl mx-auto"
          variants={bioVariants}
          initial="hidden"
          animate="visible"
        >
          I'm a passionate developer with experience in building responsive and user-friendly web applications using modern technologies like React, TypeScript, and Tailwind CSS.
        </motion.p>
        <motion.p
          className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto"
          variants={bioVariants}
          initial="hidden"
          animate="visible"
        >
          My coding journey began in high school when I built my first website, sparking a love for creating impactful digital solutions. As an IT student, I’m excited to combine creativity and technology to solve real-world problems.
        </motion.p>
        <motion.hr
          className="mt-8 border-t-2 border-blue-600 max-w-xs mx-auto"
          variants={dividerVariants}
          initial="hidden"
          animate="visible"
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <motion.div
            className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition-shadow duration-300"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            custom={0}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h3 className="text-xl font-semibold flex items-center">
              💻 Skills
            </h3>
            <div className="mt-4 space-y-2">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <p className="text-gray-600 flex items-center">
                    <span className="mr-2">{skill.icon}</span> {skill.name}
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <motion.div
                      className="bg-blue-600 h-2.5 rounded-full"
                      variants={progressVariants}
                      initial="hidden"
                      animate="visible"
                      custom={skill.percent}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition-shadow duration-300"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            custom={1}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h3 className="text-xl font-semibold flex items-center">
              💼 Experience
            </h3>
            <p className="mt-4 text-gray-600">
              Four-year degree course, about to gain real-world experience through internships and projects.
            </p>
          </motion.div>
          <motion.div
            className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition-shadow duration-300"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h3 className="text-xl font-semibold flex items-center">
              🎓 Education
            </h3>
            <div className="mt-4 text-gray-600 space-y-4">
              <div>
                <p className="font-medium">Kirinyaga University (2021–2025)</p>
                <p>Bachelor of Science in Information Technology</p>
                <p className="text-sm">Graduated in 2025, focused on web development and software engineering.</p>
              </div>
              <div>
                <p className="font-medium">Belgut Starehe Boys (2017–2020)</p>
                <p>Kenya Certificate of Secondary Education</p>
                <p className="text-sm">Excelled in Secondary Education.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About