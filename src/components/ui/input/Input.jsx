import React from 'react'
import styles from './input.module.scss'


export  function Input({...props}) {
  return (
        <input className={styles.input} {...props}  placeholder="Write the text..." type='text' autoFocus/>
  )
}
