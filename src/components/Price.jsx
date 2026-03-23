import React from 'react'  //
import styles from './Price.module.css'

const FEATURES = [
  'Доступ к платформе ProgressMe',
  '8 занятий с мультфильмами и играми',
  'Мини-группа до 10 детей',
  'Финальная презентация проекта',
  'Никакой скуки и зубрёжки',
]

export default function Price() {
  return (
    <section id="price" className={styles.section}>
      <div className="container">
        <div className={`${styles.header} reveal`}>
          <div className="section-tag tag-yellow" style={{ justifyContent: 'center' }}>💳 Стоимость</div>
          <h2 className={styles.title}>Занять место в группе</h2>
          <p className={styles.sub}>Группа небольшая — места заканчиваются быстро</p>
        </div>

        <div className={`${styles.card} reveal`}>
          <p className={styles.label}>Полный курс</p>
          <div className={styles.amount}>5 600 <span>руб</span></div>
          <p className={styles.duration}>8 занятий по программе курса</p>

          <ul className={styles.features}>
            {FEATURES.map(f => (
              <li key={f}><span className={styles.dot} />  {f}</li>
            ))}
          </ul>

          <a href="#price" className={styles.cta}>🚀 Записаться на курс</a>

          <p className={styles.urgency}>🔥 Мест осталось мало — успейте записать ребёнка</p>
        </div>
      </div>
    </section>
  )
}
