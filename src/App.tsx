import { useState } from 'react'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import { Task } from './types'
import './App.css'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>TaskFlow</h1>
        <p>Simple task management</p>
      </header>
      <main className="app-main">
        <TaskForm onAdd={addTask} />
        <TaskList 
          tasks={tasks} 
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      </main>
    </div>
  )
}

export default App
