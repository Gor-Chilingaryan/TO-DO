import React, { useEffect, useState } from 'react'
import { ToDoSection } from './components/todo-section/ToDoSection'
import { DoneSection } from './components/done-section/DoneSection'
import { Header } from './components/ui/header/Header'

export function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    if (saved) {
      return JSON.parse(saved).map(task => ({
        ...task,
        createAt: new Date(task.createAt),
        doneAt: task.doneAt ? new Date(task.doneAt) : null,
      }))
    }
    return []
  })

  const [activeSection, setActiveSection] = useState(() => {
    return localStorage.getItem('activeSection') || 'todo'
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('activeSection', activeSection)
  }, [activeSection])
  
  const addTasks = newTasks => {
    setTasks([
      ...tasks,
      {
        id: Date.now() + Math.random(),
        text: newTasks,
        done: false,
        createAt: new Date(),
        doneAt: null,
        status: 'todo',
      },
    ])
  }

  const hasDoneTasks = tasks.some(task => task.status === 'done')
  return (
    <>
      <Header
        section={activeSection}
        showDoneButton={hasDoneTasks}
        onChangeSection={setActiveSection}
      >
        {activeSection === 'todo' ? 'To DO List' : 'Done List'}
      </Header>
      {activeSection === 'todo' && (
        <ToDoSection addTasks={addTasks} setTasks={setTasks} tasks={tasks} />
      )}
      {activeSection === 'done' && (
        <DoneSection
          onChangeSection={setActiveSection}
          tasks={tasks}
          setTasks={setTasks}
        />
      )}
    </>
  )
}
