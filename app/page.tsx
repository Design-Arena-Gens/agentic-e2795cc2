'use client'

import { useState } from 'react'

export default function Home() {
  const [todos, setTodos] = useState<string[]>([])
  const [input, setInput] = useState('')
  const [count, setCount] = useState(0)

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, input])
      setInput('')
    }
  }

  const removeTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index))
  }

  return (
    <>
      <header className="header">
        <div className="container">
          <h1>📱 Mobile App</h1>
          <p>A Progressive Web App built for mobile</p>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="card">
            <h2>Counter Demo</h2>
            <p>Tap the button to increment the counter</p>
            <div style={{ fontSize: '3rem', textAlign: 'center', margin: '1rem 0', color: '#667eea' }}>
              {count}
            </div>
            <button className="button" onClick={() => setCount(count + 1)}>
              Tap to Increment
            </button>
          </div>

          <div className="card">
            <h2>Quick Todo List</h2>
            <p>Add and manage your tasks on the go</p>
            <input
              className="input"
              type="text"
              placeholder="Enter a task..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            />
            <button className="button" onClick={addTodo}>
              Add Task
            </button>

            {todos.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                {todos.map((todo, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.75rem',
                      background: '#f3f4f6',
                      borderRadius: '0.5rem',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <span style={{ color: '#1f2937' }}>{todo}</span>
                    <button
                      onClick={() => removeTodo(index)}
                      style={{
                        background: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '0.375rem',
                        padding: '0.375rem 0.75rem',
                        cursor: 'pointer',
                        fontSize: '0.875rem'
                      }}
                    >
                      Done
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid">
            <div className="feature">
              <div className="icon">⚡</div>
              <h3>Fast & Responsive</h3>
              <p>Optimized for mobile devices with smooth animations</p>
            </div>
            <div className="feature">
              <div className="icon">📱</div>
              <h3>Mobile First</h3>
              <p>Designed specifically for mobile touch interactions</p>
            </div>
            <div className="feature">
              <div className="icon">🎨</div>
              <h3>Beautiful UI</h3>
              <p>Modern design with gradient backgrounds</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2024 Mobile App • Built with Next.js</p>
        </div>
      </footer>
    </>
  )
}
