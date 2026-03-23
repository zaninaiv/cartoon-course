import React from 'react'  //
import { useRevealAll } from '../hooks/useReveal'  // ✅
import styles from './ForWhom.module.css'

const CARDS = [
  { color: 'green',  icon: '🎭', title: 'Любит мультфильмы', text: 'Ребёнок смотрит современные мультфильмы, и теперь это станет частью урока английского.' },
  { color: 'blue',   icon: '😅', title: 'Не любит учить язык', text: 'Если английский кажется скучным — мы это исправим. Дети учатся легко, с интересом и без стресса.' },
  { color: 'yellow', icon: '🗣️', title: 'Хочет начать говорить', text: 'В мини-группе до 10 человек каждый ребёнок говорит на уроке, а не просто слушает.' },
]

export default function ForWhom() {
  useRevealAll()  // ✅ Просто вызываем, без const ref =
  return (
    <section id="for-whom" className={styles.section}>
      <div className="container">
        <div className="reveal">  {/* ✅ Без ref={ref} */}
          <div className="section-tag tag-green">📌 Для кого</div>
          <h2 className="section-title">Этот курс создан для детей,<br />которые хотят учиться иначе</h2>
          <p className="section-desc">Никакой зубрёжки. Только мультфильмы, игры и живое общение.</p>
        </div>
        <div className={styles.grid}>
          {CARDS.map(({ color, icon, title, text }, i) => (
            <div key={title} className={`${styles.card} ${styles[color]} reveal d${i + 1}`}>
              <span className={styles.icon}>{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}