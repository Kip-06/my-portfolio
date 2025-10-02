import React, { useState, FormEvent } from 'react'
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaMapMarkerAlt, FaTwitter, FaInstagram } from 'react-icons/fa'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<{
    name: string
    email: string
    subject: string
    message: string
  }>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
    setSubmitMessage(null)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage(null)

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setSubmitMessage('Please enter a valid email address.')
      setIsSubmitting(false)
      return
    }

    emailjs
      .send(
        'YOUR_SERVICE_ID', // Replace with your EmailJS Service ID (from EmailJS dashboard)
        'YOUR_TEMPLATE_ID', // Replace with your EmailJS Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        'YOUR_PUBLIC_KEY' // Replace with your EmailJS User ID (public key)
      )
      .then(
        (result) => {
          console.log('Email sent:', result.text)
          setSubmitMessage('Message sent successfully!')
          setFormData({ name: '', email: '', subject: '', message: '' })
        },
        (error) => {
          console.error('Email error:', error.text)
          setSubmitMessage('Failed to send message. Please try again.')
        }
      )
      .finally(() => {
        setIsSubmitting(false)
      })
  }

  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  const bioVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
  }

  const dividerVariants = {
    hidden: { width: 0 },
    visible: { width: '100%', transition: { duration: 1, delay: 0.4 } },
  }

  return (
    <section
      id="contact"
      className="py-16 bg-cover bg-center relative"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      {/* Overlay to improve readability */}
      <div className="absolute inset-0 bg-gray-900 bg-opacity-50"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl font-bold text-center text-white mb-6"
          variants={headingVariants}
          initial="hidden"
          animate="visible"
        >
          Contact Me
        </motion.h2>
        <motion.p
          className="text-lg text-gray-200 max-w-2xl mx-auto text-center mb-12"
          variants={bioVariants}
          initial="hidden"
          animate="visible"
        >
          I’d love to hear from you! Whether it’s a project idea or a quick chat, feel free to reach out.
        </motion.p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <FaEnvelope className="text-blue-600 mr-3" aria-hidden="true" />
                <a
                  href="mailto:emmanuelkipla03@gmail.com"
                  className="text-gray-600 hover:text-blue-600"
                >
                  emmanuelkipla03@gmail.com
                </a>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-blue-600 mr-3" aria-hidden="true" />
                <a
                  href="tel:+254757648614"
                  className="text-gray-600 hover:text-blue-600"
                >
                  +254 757 648 614
                </a>
              </li>
              <li className="flex items-center">
                <FaLinkedin className="text-blue-600 mr-3" aria-hidden="true" />
                <a
                  href="https://www.linkedin.com/in/emmanuel-kiplangat-415558315"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600"
                >
                  LinkedIn Profile
                </a>
              </li>
              <li className="flex items-center">
                <FaGithub className="text-blue-600 mr-3" aria-hidden="true" />
                <a
                  href="https://github.com/Kip-06"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600"
                >
                  GitHub Profile
                </a>
              </li>
              <li className="flex items-center">
                <FaMapMarkerAlt className="text-blue-600 mr-3" aria-hidden="true" />
                <span className="text-gray-600">Nairobi, Kenya</span>
              </li>
              <li className="flex items-center">
                <FaTwitter className="text-blue-600 mr-3" aria-hidden="true" />
                <a
                  href="https://twitter.com/your_twitter_username"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Twitter Profile
                </a>
              </li>
              <li className="flex items-center">
                <FaInstagram className="text-blue-600 mr-3" aria-hidden="true" />
                <a
                  href="https://instagram.com/your_instagram_username"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600"
                >
                  Instagram Profile
                </a>
              </li>
            </ul>
            <motion.hr
              className="mt-6 border-t-2 border-blue-600"
              variants={dividerVariants}
              initial="hidden"
              animate="visible"
            />
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-semibold">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Your Name"
                  required
                  aria-required="true"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-semibold">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Your Email"
                  required
                  aria-required="true"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="subject" className="block text-gray-700 font-semibold">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Message Subject"
                  required
                  aria-required="true"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-gray-700 font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  rows={4}
                  placeholder="Your Message"
                  required
                  aria-required="true"
                ></textarea>
              </div>
              {submitMessage && (
                <p
                  className={`mb-4 text-center ${
                    submitMessage.includes('successfully')
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {submitMessage}
                </p>
              )}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-400"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact