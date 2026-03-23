import React from 'react'  //
import styles from './How.module.css'

const CARDS = [
  { emoji: '🖥️', title: 'Онлайн-платформа',  desc: 'Интерактивная платформа ProgressMe с заданиями и материалами' },
  { emoji: '👫', title: 'Мини-группа',        desc: 'До 10 человек — каждый ребёнок активен и слышен' },
  { emoji: '📅', title: '8 занятий',          desc: 'Полный курс по программе с финальным проектом' },
  { emoji: '🎯', title: 'Активное участие',   desc: 'Каждый ребёнок говорит, играет и участвует в каждом уроке' },
]

export default function How() {
  return (
    <section id="how" className={styles.section}>
      <div className="container">
        <div className="reveal">
          <div className="section-tag tag-blue">💻 Как проходят занятия</div>
          <h2 className="section-title">Всё что нужно —<br />компьютер и интернет</h2>
          <p className="section-desc" style={{ marginBottom: 40 }}>Занятия проходят онлайн на удобной интерактивной платформе ProgressMe.</p>
        </div>
        <div className={styles.grid}>
          {CARDS.map(({ emoji, title, desc }, i) => (
            <div key={title} className={`${styles.card} reveal d${i + 1}`}>
              <span className={styles.emoji}>{emoji}</span>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
