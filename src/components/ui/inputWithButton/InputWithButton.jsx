import React, { useState } from 'react'
import style from './inputWithButton.module.scss'
import { Input } from '../input/Input'
import { Button } from '../button/Button'

export function InputWithButton({ onAddTasks }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleClick = () => {
    if (value.trim() !== '') {
      onAddTasks(value)
      setValue('')
      setError('')
    } else {
      setError('The text you entered is incorrect')
      setValue('')
    }
  }

  return (
    <>
      <div className={style.inputWithButton}>
        <Input
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Напиши задачу..."
          onKeyDown={e => e.key === 'Enter' && handleClick()}
        />
        <Button
          type="button"
          onClick={handleClick}
          className={style.btn_submit}
        >
          Submit
        </Button>
      </div>
      {error && <div className={style.error}>{error}</div>}
    </>
  )
}
