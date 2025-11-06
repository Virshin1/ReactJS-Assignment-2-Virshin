import React, { useState } from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import StudentInput from './component/studentInput.jsx'
import StudentRender from './component/studentRender.jsx'

function App() {
  const [students, setStudents] = useState([])

  function handleAdd(student) {
    // add new student to start of list
    setStudents((prev) => [student, ...prev])
  }

  return (
    <div style={{ padding: 12 }}>
      <StudentInput onAdd={handleAdd} />
      <StudentRender items={students} />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

export default App
