import React from 'react'
import './Footer.css'

const Footer: React.FC = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>React App</h3>
            <p>
              Uma aplicação moderna construída com React, TypeScript e Vite. 
              Desenvolvida com as melhores práticas de desenvolvimento web.
            </p>
          </div>
          <div className="footer-section">
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="#home">Início</a></li>
              <li><a href="#about">Sobre</a></li>
              <li><a href="#services">Serviços</a></li>
              <li><a href="#contact">Contato</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Tecnologias</h4>
            <ul>
              <li>React 18</li>
              <li>TypeScript</li>
              <li>Vite</li>
              <li>CSS3</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contato</h4>
            <p>Email: contato@reactapp.com</p>
            <p>Telefone: (11) 99999-9999</p>
            <div className="social-links">
              <a href="#" aria-label="GitHub">GitHub</a>
              <a href="#" aria-label="LinkedIn">LinkedIn</a>
              <a href="#" aria-label="Twitter">Twitter</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 React App. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
