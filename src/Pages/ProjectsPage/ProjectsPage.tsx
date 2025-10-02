import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Projects from '../../components/Projects/Projects'
import Footer from '../../components/Footer/Footer'

const ProjectsPage: React.FC = () => {
  const projects = [
    {
      title: 'Hospital Management System',
      description: 'This is Hospital Management System integradted with AI vhatbot that helps in analysing patient symptoms and providing the diagnosis with treatment. also advices the patient if it`s necessary to see a doctor and helps in booking the appointments and managing the patients records, appointments and prescriptions. ',
      image: 'https://via.placeholder.com/300x200',
      link: '#',
    },
    {
      title: 'Rent Payment System',
      description: 'This system enables tenants pay their rent online and also enables the landlord to manage the tenants and their payments.',
      image: 'https://via.placeholder.com/300x200',
      link: '#',
    },
    {
      title: 'E-commerce Website',
      description: 'Yet another project description.',
      image: 'https://via.placeholder.com/300x200',
      link: '#',
    },
    {
      title: 'Appointment Management System',
      description: 'This system helps in booking and managing appointments. It`s suitable for any company',
      image: 'https://via.placeholder.com/300x200',
      link: '#',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Projects projects={projects} />
      <Footer />
    </div>
  )
}

export default ProjectsPage