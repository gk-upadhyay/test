import { useState } from 'react'
import './App.css'
import TodoApp from './components/Task'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <h2>Todo Application</h2>
      <TodoApp />
    </>
  )
}

export default App
