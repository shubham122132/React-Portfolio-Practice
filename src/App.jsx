import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const name = "Shubham kumar"
  const profession = "Full Stack Developer"
  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio website to showcase my projects and skills.",
      link: "https://portfolio.example.com"
    },
    {
      title: "E-commerce Platform",
      description: "An online platform for buying and selling products.",
      link: "https://ecommerce.example.com"
    }
  ]
  return (
    <div className="App">
      {/* Header Section */}
      <header className='header'>
        <h1>{name}</h1>
        <p>{profession}</p>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      {/* About Section */}
      <section id="about" className='about'>
        <h2>About Me</h2>
        <p>Hello! I'm {name}, a passionate {profession} with experience in building web applications.</p>
      </section>
      {/* Projects Section */}
      <section id="projects" className='projects'>
        <h2>Projects</h2>
        <div className='project-list'>
          {projects.map((project, index) => (

            <div key={index} className='project-item'>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
            </div>
            
          ))}
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className='contact'>
        <h2>Contact Me</h2>
        <p>If you'd like to get in touch, feel free to reach out!</p>
        <a href="mailto:shubham@example.com">Email Me</a>
      </section>
      {/* Footer Section */}
      <footer className='footer'>
        <p>&copy; 2025 Shubham Kumar. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App
