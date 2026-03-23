import React from 'react'  //
import styles from './Program.module.css'

const LESSONS = [
  { title: 'Знакомство с мультфильмом и героями',     desc: 'Первый взгляд на мир мультфильма, знакомство с персонажами и их английскими именами' },
  { title: 'Эмоции, внешность и характер',            desc: 'Учимся описывать героев, их чувства и внешность на английском' },
  { title: 'Диалоги и разговорные фразы',             desc: 'Разбираем живые диалоги из мультфильма, учимся говорить «как в кино»' },
  { title: 'Грамматика через игру',                   desc: 'Грамматические правила в форме игр — без скуки и зубрёжки' },
  { title: 'Озвучка персонажей',                      desc: 'Дети сами озвучивают любимых героев — это и практика произношения, и огромное удовольствие!' },
  { title: 'Игры и задания по сюжету',                desc: 'Интерактивные задания, викторины и ролевые игры по сюжету мультфильма' },
  { title: 'Подготовка проекта',                      desc: 'Работаем над финальным мини-проектом о любимом герое' },
  { title: 'Финальное занятие — презентация любимого героя ⭐', desc: 'Каждый ребёнок представляет своего героя и демонстрирует прогресс за курс' },
]

export default function Program() {
  return (
    <section id="program" className={styles.section}>
      <div className="container">
        <div className="reveal">
          <div className="section-tag tag-yellow">📚 Программа курса</div>
          <h2 className="section-title">8 занятий — 8 шагов<br />к уверенному английскому</h2>
          <p className="section-desc" style={{ marginBottom: 40 }}>Каждый урок ведёт ребёнка всё ближе к свободному общению.</p>
        </div>
        <div className={styles.list}>
          {LESSONS.map(({ title, desc }, i) => (
            <div key={i} className={`${styles.item} reveal`}>
              <div className={`${styles.num} ${styles['n' + (i + 1)]}`}>{i + 1}</div>
              <div className={styles.body}>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
