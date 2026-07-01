import React, { useState } from 'react'
import axios from 'axios'

export const Create = () => {
  const [task, setTask] = useState('')

  const handleAdd = () => {
    if (!task.trim()) return

    axios.post('http://localhost:5000/add', { task })
      .then(res => {
        console.log(res.data)
        setTask('') 
        window.location.reload()
      })
      .catch(error => console.log(error))
  }

  return (
    <div className='create_form'>
      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="button" onClick={handleAdd}>
        Add
      </button>
    </div>
  )
}