import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useAnimation, useCycle } from 'framer-motion'
import profilePic from '../../assets/profile.jpg'

const Header: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null)
  const overlayControls = useAnimation()
  const [tagline, cycleTagline] = useCycle(
    'Web Developer',
    'Designer',
    'FullStack Developer'
  )

  useEffect(() => {
    const handleScroll = () => {
      if (headerRef.current) {
        const scrollPosition = window.scrollY
        headerRef.current.style.backgroundPositionY = `${scrollPosition * 0.3}px`
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    overlayControls.start({ opacity: 0.6, transition: { duration: 1.5, ease: 'easeOut' } })
  }, [overlayControls])

  useEffect(() => {
    const interval = setInterval(() => {
      cycleTagline()
    }, 3000)
    return () => clearInterval(interval)
  }, [cycleTagline])

  return (
    <header
      ref={headerRef}
      className="relative h-screen bg-cover bg-center flex items-center justify-center overflow-hidden"
      aria-label="Hero Section"
      style={{
        backgroundImage: `url('/techimage.jpg')`,
      }}
    >
      {/* Animated Overlay */}
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ opacity: 0 }}
        animate={overlayControls}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white">
        {/* Profile Picture with Animation */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <img
            src={profilePic}
            alt="Emmanuel Kiplangat Profile Picture"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto border-4 border-white shadow-lg"
          />
        </motion.div>

        {/* Welcome Message and Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold">Hi, I'm Emmanuel Kiplangat</h1>
          <motion.p
            className="mt-4 text-xl md:text-2xl"
            key={tagline}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {tagline}
          </motion.p>
          <p className="mt-2 text-lg md:text-xl text-gray-300">
            Crafting user-friendly web experiences with modern technologies
          </p>
          <div className="mt-6 flex justify-center space-x-4">
            <Link
              to="/projects"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
            >
              View My Work
            </Link>
            <a
              href="/resume.pdf"
              download
              className="bg-transparent border-2 border-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors duration-300"
            >
              Download Resume
            </a>
          </div>
          {/* Social Media Links */}
          <div className="mt-6 flex justify-center space-x-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-200 hover:text-blue-600 transition-colors duration-300"
              aria-label="GitHub Profile"
            >
              <i className="fab fa-github text-2xl"></i>
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-200 hover:text-blue-600 transition-colors duration-300"
              aria-label="LinkedIn Profile"
            >
              <i className="fab fa-linkedin text-2xl"></i>
            </a>
            <a
              href="https://x.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-200 hover:text-blue-600 transition-colors duration-300"
              aria-label="X Profile"
            >
              <i className="fab fa-x-twitter text-2xl"></i>
            </a>
          </div>
        </motion.div>
      </div>
    </header>
  )
}

export default Header