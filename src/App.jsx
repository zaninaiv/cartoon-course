import React from 'react'  // ✅ Добавь это!
// ... остальные импорты
import { useRevealAll } from './hooks/useReveal'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import ForWhom  from './components/ForWhom'
import Inside   from './components/Inside'
import Program  from './components/Program'
import Why      from './components/Why'
import How      from './components/How'
import Price    from './components/Price'
import Footer   from './components/Footer'

export default function App() {
  useRevealAll()

  return (
    <>
      <Navbar />
      <Hero />
      <ForWhom />
      <Inside />
      <Program />
      <Why />
      <How />
      <Price />
      <Footer />
    </>
  )
}
