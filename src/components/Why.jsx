import React from 'react'  //
import styles from './Why.module.css'

const REASONS = [
  'Современные мультфильмы, которые дети действительно смотрят',
  'Много игр и живого общения на каждом уроке',
  'Нет скучных правил и зубрёжки',
  'Ребёнок говорит по-английски почти на каждом уроке',
  'Мини-группа до 10 человек — индивидуальное внимание',
  'Результат виден уже через несколько занятий',
]

export default function Why() {
  return (
    <section id="why" className={styles.section}>
      <div className="container">
        <div className="reveal">
          <div className="section-tag tag-green">✨ Почему нравится</div>
          <h2 className="section-title">Почему детям нравится<br />этот курс</h2>
          <p className="section-desc" style={{ marginBottom: 40 }}>Результат виден уже через несколько занятий — это работает!</p>
        </div>
        <div className={styles.grid}>
          {REASONS.map((text, i) => (
            <div key={i} className={`${styles.card} reveal d${(i % 3) + 1}`}>
              <div className={styles.check}>✓</div>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
