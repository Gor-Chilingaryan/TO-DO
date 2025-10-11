import React, { useState } from 'react'
import style from './inputWithButton.module.scss'
import { Input } from '../input/Input'
import { Button } from '../button/Button'

export function InputWithButton({ onAddTasks }) {
  const [value, setValue] = useState('')

  const handleClick = () => {
    if (value.trim() !== '') {
      onAddTasks(value)
      setValue('')
    }else{
      alert('The text you entered is incorrect')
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
        />
        <Button type="button" onClick={handleClick} className={style.btn_submit}>
          Submit
        </Button>
      </div>
    </>
  )
}
