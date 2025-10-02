// src/pages/ContactPage.tsx
import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Contact from '../../components/Contacts/Contacts'
import Footer from '../../components/Footer/Footer'

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Contact />
      <Footer />
    </div>
  )
}

export default ContactPage