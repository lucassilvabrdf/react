import React from 'react'
import './About.css'

const About: React.FC = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2>Sobre Nossa Aplicação</h2>
            <p>
              Esta é uma aplicação React moderna construída com TypeScript, Vite e as melhores 
              práticas de desenvolvimento web. Nossa missão é proporcionar uma experiência 
              de usuário excepcional através de uma interface intuitiva e responsiva.
            </p>
            <p>
              Utilizamos tecnologias de ponta como React 18, TypeScript para type safety, 
              e Vite para um desenvolvimento rápido e eficiente. A aplicação é totalmente 
              responsiva e otimizada para performance.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h3>100%</h3>
                <p>TypeScript</p>
              </div>
              <div className="stat">
                <h3>React 18</h3>
                <p>Framework</p>
              </div>
              <div className="stat">
                <h3>Vite</h3>
                <p>Build Tool</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="tech-stack">
              <div className="tech-item">React</div>
              <div className="tech-item">TypeScript</div>
              <div className="tech-item">Vite</div>
              <div className="tech-item">CSS3</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
