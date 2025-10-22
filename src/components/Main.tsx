import React from 'react'
import Hero from './Hero'
import Features from './Features'
import About from './About'
import './Main.css'

const Main: React.FC = () => {
  return (
    <main className="main">
      <Hero />
      <Features />
      <About />
    </main>
  )
}

export default Main
