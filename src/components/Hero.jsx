import React from 'react'  //
import styles from './Hero.module.css'

const STATS = [
  { num: '9–13',  label: 'лет' },
  { num: 'A1–A2', label: 'уровень' },
  { num: 'до 10', label: 'детей в группе' },
  { num: '8',     label: 'занятий' },
]

const EMOJIS = ['🎬', '🌟', '📚', '🎮', '🏆']

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />

      <div className={styles.badge}>✨ Набор открыт · Мест мало</div>

      <div className={styles.emojiRow}>
        {EMOJIS.map((e, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.2}s` }}>{e}</span>
        ))}
      </div>

      <h1 className={styles.title}>
        <span className={styles.yellow}>Английский для детей</span>
        <br />в <span className={styles.green}>мультфильмах</span>
      </h1>

      <p className={styles.subtitle}>
        Ваш ребёнок любит мультфильмы, но не любит учить английский?
        <br />Тогда этот курс — идеальный вариант 🎯
      </p>

      <div className={styles.cta}>
        <a href="#price" className="btn-main">🚀 Записаться на курс</a>
        <span className={styles.hint}>Бесплатная консультация перед записью</span>
      </div>

      <div className={styles.statsStrip}>
        {STATS.map(({ num, label }) => (
          <div key={label} className={styles.statPill}>
            <span className={styles.num}>{num}</span>
            <span className={styles.label}>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
