import React, { useEffect, useState } from 'react'
import style from './header.module.scss'
import { Button } from '../button/Button'

export function Header({ children, section, showDoneButton, onChangeSection }) {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const timeNow = setInterval(() => setTime(new Date()), 1e3)
    return () => clearInterval(timeNow)
  }, [])

  return (
    <header className={style.header}>
      <span className={style.time}>
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </span>
      <div>
        <h1 className={style.title}>{children}</h1>
      </div>

      {showDoneButton && (
        <Button
          className={style.navigate}
          onClick={() => onChangeSection(section === 'done' ? 'todo' : 'done')}
        >
          {section === 'done' ? ' Back to ➡️ To Do' : 'Go to ➡️  Done'}
        </Button>
      )}
    </header>
  )
}

{
  /* <div className={style.navigate}>
        <p>
          {' '}
          Go to ➡️{' '}
          <a href={'../done/DoneSection.jsx' && '../toDo/ToDoSection.jsx'}>
            {'Done List ' && 'To Do'}
          </a>
        </p>
      </div> */
}
