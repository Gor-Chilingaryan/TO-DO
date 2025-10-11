import React from 'react'
import styles from './button.module.scss'

export  function Button({className,children,...props}) {
  return (
    <button className={`${styles.button} ${className || ''}`} {...props}>{children}</button>
  )
}
