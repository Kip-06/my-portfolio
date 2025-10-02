import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const location = useLocation()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-4 sticky top-0 z-50 shadow-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 flex justify-between items-center">
        {/* Logo/Brand */}
        <Link to="/" className="text-2xl font-extrabold hover:scale-105 transition-transform duration-300">
          Emmanuel Kiplangat
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li>
            <Link
              to="/"
              className={`text-lg transition-colors duration-300 hover:border-b-2 hover:border-blue-600 ${
                location.pathname === '/' ? 'border-b-2 border-blue-600 font-bold' : ''
              }`}
              aria-current={location.pathname === '/' ? 'page' : undefined}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={`text-lg transition-colors duration-300 hover:border-b-2 hover:border-blue-600 ${
                location.pathname === '/about' ? 'border-b-2 border-blue-600 font-bold' : ''
              }`}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/projects"
              className={`text-lg transition-colors duration-300 hover:border-b-2 hover:border-blue-600 ${
                location.pathname === '/projects' ? 'border-b-2 border-blue-600 font-bold' : ''
              }`}
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`text-lg transition-colors duration-300 hover:border-b-2 hover:border-blue-600 ${
                location.pathname === '/contact' ? 'border-b-2 border-blue-600 font-bold' : ''
              }`}
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.ul
        className="md:hidden bg-gradient-to-r from-blue-900 to-blue-700 text-white flex flex-col items-center space-y-4 py-4"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <li>
          <Link
            to="/"
            className={`text-lg transition-colors duration-300 hover:border-b-2 hover:border-blue-600 ${
              location.pathname === '/' ? 'border-b-2 border-blue-600 font-bold' : ''
            }`}
            onClick={toggleMenu}
            aria-current={location.pathname === '/' ? 'page' : undefined}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className={`text-lg transition-colors duration-300 hover:border-b-2 hover:border-blue-600 ${
              location.pathname === '/about' ? 'border-b-2 border-blue-600 font-bold' : ''
            }`}
            onClick={toggleMenu}
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to="/projects"
            className={`text-lg transition-colors duration-300 hover:border-b-2 hover:border-blue-600 ${
              location.pathname === '/projects' ? 'border-b-2 border-blue-600 font-bold' : ''
            }`}
            onClick={toggleMenu}
          >
            Projects
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className={`text-lg transition-colors duration-300 hover:border-b-2 hover:border-blue-600 ${
              location.pathname === '/contact' ? 'border-b-2 border-blue-600 font-bold' : ''
            }`}
            onClick={toggleMenu}
          >
            Contact
          </Link>
        </li>
      </motion.ul>
    </nav>
  )
}

export default Navbar