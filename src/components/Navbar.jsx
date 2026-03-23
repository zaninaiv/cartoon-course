import React from 'react'  //
import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { href: '#for-whom', label: '📌 Для кого' },
  { href: '#inside',   label: '📚 Курс' },
  { href: '#program',  label: '📋 Программа' },
  { href: '#why',      label: '✨ Почему' },
  { href: '#how',      label: '💻 Занятия' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const [activeId, setActiveId]     = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id) })
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const closeMobile = () => setMenuOpen(false)

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <a href="#" className={styles.logo}>
          <div className={styles.logoIcon}>🎬</div>
          <div className={styles.logoText}>
            Английский
            <span>в мультфильмах</span>
          </div>
        </a>

        <ul className={styles.links}>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={activeId === href.slice(1) ? styles.active : ''}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.cta}>
          <a href="#price">🚀 Записаться</a>
        </div>

        <button
          className={`${styles.burger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Меню"
        >
          <span /><span /><span />
        </button>
      </nav>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} onClick={closeMobile}>{label}</a>
          ))}
          <a href="#price" className={styles.mobileCta} onClick={closeMobile}>
            🚀 Записаться на курс
          </a>
        </div>
      )}
    </>
  )
}
