import React from 'react'  //
import styles from './Inside.module.css'

const ITEMS = [
  { bg: 'blue',   icon: '🎬', text: 'Смотрим сцены из мультфильмов' },
  { bg: 'yellow', icon: '💡', text: 'Разбираем слова и выражения' },
  { bg: 'green',  icon: '🎮', text: 'Играем в лексические и грамматические игры' },
  { bg: 'orange', icon: '🎭', text: 'Разыгрываем диалоги' },
  { bg: 'blue',   icon: '🎙️', text: 'Озвучиваем персонажей' },
  { bg: 'yellow', icon: '✍️', text: 'Выполняем интерактивные задания' },
  { bg: 'green',  icon: '🏆', text: 'Готовим небольшой проект' },
  { bg: 'orange', icon: '🌟', text: 'Финальная презентация любимого героя' },
]

const RESULTS = [
  { icon: '👂', text: 'Ребёнок начинает понимать английскую речь на слух' },
  { icon: '📖', text: 'Увеличивает словарный запас в контексте' },
  { icon: '💬', text: 'Перестаёт бояться говорить по-английски' },
  { icon: '❤️', text: 'Начинает любить английский язык' },
]

export default function Inside() {
  return (
    <section id="inside" className={styles.section}>
      <div className="container">
        <div className="reveal">
          <div className="section-tag tag-blue">📚 Что будет на курсе</div>
          <h2 className="section-title">Каждое занятие — это целое приключение</h2>
          <p className="section-desc">Каждый урок построен вокруг фрагмента мультфильма, который интересен детям 9–13 лет.</p>
        </div>
        <div className={styles.grid}>
          {ITEMS.map(({ bg, icon, text }, i) => (
            <div key={i} className={`${styles.item} reveal d${(i % 3) + 1}`}>
              <div className={`${styles.iconBox} ${styles['ic-' + bg]}`}>{icon}</div>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className={`${styles.results} reveal`}>
          {RESULTS.map(({ icon, text }) => (
            <div key={text} className={styles.result}>
              <div className={styles.arrow}>{icon}</div>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
