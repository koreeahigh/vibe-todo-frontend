import { useState, useEffect } from 'react'
import './App.css'

const API = import.meta.env.VITE_API_URL

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    fetchTodos()
  }, [])

  async function fetchTodos() {
    const res = await fetch(`${API}`)
    const data = await res.json()
    setTodos(data)
  }

  async function addTodo() {
    if (!input.trim()) return
    await fetch(`${API}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input }),
    })
    setInput('')
    fetchTodos()
  }

  async function deleteTodo(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    fetchTodos()
  }

  async function toggleComplete(todo) {
    await fetch(`${API}/${todo._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !todo.completed }),
    })
    fetchTodos()
  }

  async function saveEdit(id) {
    if (!editText.trim()) return
    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: editText }),
    })
    setEditId(null)
    setEditText('')
    fetchTodos()
  }

  function startEdit(todo) {
    setEditId(todo._id)
    setEditText(todo.title)
  }

  function handleKeyDown(e, action) {
    if (e.key === 'Enter') action()
  }

  return (
    <div className="container">
      <h1>코딩알려주는누나</h1>

      <div className="input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => handleKeyDown(e, addTodo)}
          placeholder="할일을 입력하세요"
        />
        <button onClick={addTodo}>추가</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className={todo.completed ? 'done' : ''}>
            {editId === todo._id ? (
              <div className="edit-row">
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, () => saveEdit(todo._id))}
                  autoFocus
                />
                <button onClick={() => saveEdit(todo._id)}>저장</button>
                <button onClick={() => setEditId(null)}>취소</button>
              </div>
            ) : (
              <div className="todo-row">
                <input
                  type="checkbox"
                  checked={!!todo.completed}
                  onChange={() => toggleComplete(todo)}
                />
                <span className="title" onClick={() => toggleComplete(todo)}>
                  {todo.title}
                </span>
                <div className="actions">
                  <button onClick={() => startEdit(todo)}>수정</button>
                  <button className="del" onClick={() => deleteTodo(todo._id)}>삭제</button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
