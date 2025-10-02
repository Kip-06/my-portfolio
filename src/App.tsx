import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './Pages/Homepage/Homepage'
import AboutPage from './Pages/AboutPage/AboutPage'
import ProjectsPage from './Pages/ProjectsPage/ProjectsPage'
import ContactPage from './Pages/ContactsPage/ContactsPage'

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  )
}

export default App