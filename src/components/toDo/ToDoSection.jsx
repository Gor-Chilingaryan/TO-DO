import React from 'react'
import style from './toDoSection.module.scss'
import { InputWithButton } from '../ui/inputWithButton/InputWithButton'
import { Tasks } from '../ui/tasks/Tasks'

export function ToDoSection({addTasks,setTasks,tasks}) {
  

  return (
    <div className={style.todo_container}>
      
      {/* Ввод задачи */}
      <InputWithButton onAddTasks={addTasks} />
      {/* Список задач */}
      <Tasks tasks={tasks} setTasks={setTasks} />
    </div>
  )
}
