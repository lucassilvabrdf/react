import React from 'react'
import './Features.css'

const Features: React.FC = () => {
  const features = [
    {
      icon: '⚡',
      title: 'Performance',
      description: 'Otimizado para velocidade e eficiência máxima'
    },
    {
      icon: '🎨',
      title: 'Design Moderno',
      description: 'Interface elegante e responsiva para todos os dispositivos'
    },
    {
      icon: '🔒',
      title: 'Segurança',
      description: 'Desenvolvido com as melhores práticas de segurança'
    },
    {
      icon: '📱',
      title: 'Responsivo',
      description: 'Funciona perfeitamente em desktop, tablet e mobile'
    },
    {
      icon: '🚀',
      title: 'Escalável',
      description: 'Arquitetura preparada para crescimento futuro'
    },
    {
      icon: '💡',
      title: 'Inovação',
      description: 'Tecnologias mais recentes e tendências do mercado'
    }
  ]

  return (
    <section className="features" id="services">
      <div className="features-container">
        <div className="features-header">
          <h2>Recursos Incríveis</h2>
          <p>Descubra tudo que nossa aplicação pode oferecer</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
