import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import QuoteBanner from './components/QuoteBanner'

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('reactTodos')
    return saved ? JSON.parse(saved) : [
      { text: '掌握 React 组件拆分', completed: true },
      { text: '掌握 Tailwind CSS 原子化类名', completed: false }
    ]
  })

  useEffect(() => {
    localStorage.setItem('reactTodos', JSON.stringify(todos))
  }, [todos])

  const handleAddTodo = (text) => {
    setTodos([...todos, { text, completed: false }])
  }

  const handleToggleTodo = (index) => {
    const nextTodos = [...todos]
    nextTodos[index].completed = !nextTodos[index].completed
    setTodos(nextTodos)
  }

  const handleDeleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-slate-950 flex justify-center pt-16 px-4 font-sans text-slate-100 selection:bg-sky-500 selection:text-slate-900">
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl w-full max-w-sm shadow-2xl shadow-black/40 h-fit backdrop-blur-sm">
        <h2 className="text-xl font-bold mb-4 text-sky-400 tracking-tight flex items-center justify-between">
          <span>今日任务清单</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 font-normal border border-sky-500/20">
            {todos.filter(t => t.completed).length}/{todos.length}
          </span>
        </h2>
        
        <QuoteBanner />
        <TodoInput onAdd={handleAddTodo} />
        
        <ul className="divide-y divide-slate-800/40">
          {todos.map((item, index) => (
            <TodoItem 
              key={index}
              todo={item}
              index={index}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}