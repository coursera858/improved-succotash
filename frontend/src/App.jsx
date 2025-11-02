import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = '/api/todos'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [newTodo, setNewTodo] = useState({
    title: '',
    description: ''
  })

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(API_URL)
      setTodos(response.data)
    } catch (err) {
      setError('Failed to load todos. Make sure the backend server is running.')
      console.error('Error fetching todos:', err)
    } finally {
      setLoading(false)
    }
  }

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos()
  }, [])

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setNewTodo(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Add new todo
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!newTodo.title.trim()) {
      alert('Please enter a title for your todo')
      return
    }

    try {
      const response = await axios.post(API_URL, newTodo)
      setTodos(prev => [response.data, ...prev])
      setNewTodo({ title: '', description: '' })
    } catch (err) {
      setError('Failed to add todo')
      console.error('Error adding todo:', err)
    }
  }

  // Toggle todo completion status
  const toggleComplete = async (id, currentStatus) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        completed: !currentStatus
      })
      setTodos(prev => prev.map(todo => 
        todo._id === id ? response.data : todo
      ))
    } catch (err) {
      setError('Failed to update todo')
      console.error('Error updating todo:', err)
    }
  }

  // Delete todo
  const deleteTodo = async (id) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) {
      return
    }

    try {
      await axios.delete(`${API_URL}/${id}`)
      setTodos(prev => prev.filter(todo => todo._id !== id))
    } catch (err) {
      setError('Failed to delete todo')
      console.error('Error deleting todo:', err)
    }
  }

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>✨ MERN Todo App</h1>
        <p>Stay organized and productive</p>
      </header>

      <form className="todo-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Todo Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={newTodo.title}
            onChange={handleChange}
            placeholder="What needs to be done?"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={newTodo.description}
            onChange={handleChange}
            placeholder="Add more details..."
          />
        </div>
        <button type="submit" className="btn btn-primary">
          ➕ Add Todo
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      <div className="todo-list">
        {loading ? (
          <div className="loading">Loading todos...</div>
        ) : todos.length === 0 ? (
          <div className="todo-list-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p>No todos yet. Add one above to get started!</p>
          </div>
        ) : (
          todos.map(todo => (
            <div 
              key={todo._id} 
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
            >
              <div className="todo-header">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo._id, todo.completed)}
                />
                <div className="todo-title">{todo.title}</div>
              </div>
              {todo.description && (
                <div className="todo-description">{todo.description}</div>
              )}
              <div className="todo-footer">
                <div className="todo-date">
                  {formatDate(todo.createdAt)}
                </div>
                <button
                  className="btn btn-delete"
                  onClick={() => deleteTodo(todo._id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App

