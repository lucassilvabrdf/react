import React from 'react'
import './Hero.css'

const Hero: React.FC = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Abel José da Silva <span className="highlight">React App</span>
          </h1>
          <p className="hero-description">
            Uma aplicação React moderna e responsiva, construída com as melhores práticas 
            de desenvolvimento web. Explore recursos incríveis e uma experiência de usuário excepcional.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Começar Agora</button>
            <button className="btn-secondary">Saiba Mais</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-card">
            <div className="card-content">
              <h3>React + TypeScript</h3>
              <p>Desenvolvimento moderno e seguro</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
