import style from './DoneSection.module.scss'
import { Button } from '../ui/button/Button'

export const DoneSection = ({ tasks, setTasks, onChangeSection }) => {
  function removeTask(id) {
    const isConfirm = window.confirm(
      'Are you sure you want to delete the task?'
    )
    if (isConfirm) {
      const newTasks = tasks.filter(task => task.id !== id)
      setTasks(newTasks)

      const hasDone = newTasks.some(task => task.status === 'done')
      if (!hasDone) {
        onChangeSection('todo')
      }
    }
  }

  return (
    <div className={style.done_container}>
      <div className={style.cont}>
        {tasks
          .filter(task => task.status === 'done')
          .map(task => {
            return (
              <div className={style.done} key={task.id}>
                <div className={style.doneContent}>
                  {/* Текст задачи */}
                  <span className={style.doneText}>{task.text}</span>

                  {/* Время добавления */}
                  {task.createAt && (
                    <span className={style.timeAdded}>
                      Added at:{' '}
                      {task.createAt.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  )}

                  {/* Время выполнения */}
                  {task.doneAt && (
                    <span className={style.timeDone}>
                      Done at:{' '}
                      {task.doneAt.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  )}
                </div>
                <div className={style.doneButtons}>
                  <Button
                    onClick={() => removeTask(task.id)}
                    type="button"
                    className={style.btn_cancel}
                  >
                    Delete ❌
                  </Button>
                </div>
              </div>
            )
          })}
      </div>
    </div>
  )
}
