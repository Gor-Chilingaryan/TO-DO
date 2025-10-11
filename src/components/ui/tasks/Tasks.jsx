import React from 'react'
import style from './tasks.module.scss'
import { Button } from '../button/Button'

export function Tasks({ tasks, setTasks }) {
  function removeTask(id) {
    const isConfirm = window.confirm(
      'Are you sure you want to delete the task?'
    )
    if (isConfirm) {
      const newTasks = tasks.filter(task => task.id !== id)
      setTasks(newTasks)
    }
  }
  function markAsDone(id) {
    const taskDone = tasks.map(task => {
      if (task.id === id) {
        return { ...task, status: 'done', doneAt: new Date() }
      } else {
        return task
      }
    })
    setTasks(taskDone)
  }
  return (
    <div className={style.tasks_container}>
      {tasks
        .filter(task => task.status === 'todo')
        .map(task => {
          return (
            <div className={style.task} key={task.id}>
              <span>
                {task.text}{' '}
                <p>
                  Added at:{' '}
                  {task.createAt &&
                    task.createAt.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                </p>
              </span>
              <div className={style.taskButtons}>
                <Button
                  onClick={() => markAsDone(task.id)}
                  type="button"
                  className={style.btn_done}
                >
                  Done ✅
                </Button>
                <Button
                  type="button"
                  className={style.btn_cancel}
                  onClick={() => removeTask(task.id)}
                >
                  Cancel ❌
                </Button>
              </div>
            </div>
          )
        })}
    </div>
  )
}
