import React, { useState, useEffect } from 'react'
import { Create } from './Create'
import axios from 'axios'
import { BsCircleFill, BsFillTrashFill, BsFillCheckCircleFill  } from 'react-icons/bs'


export const Home = () => {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('http://localhost:5000/get')
      .then(result => {
        setTodos(result.data)
        setLoading(false)
      })
      .catch(err => {
        console.log(err)
        setLoading(false)
      })
  }, [])

  const handleEdit = (id) => {
        axios.put('http://localhost:5000/update/'+id)
        .then(() => window.location.reload())
        .catch(err => console.log(err))
  }

  const handleDelete = (id) => {
    axios.delete('http://localhost:5000/delete/'+id)
        .then(result => {
            window.location.reload()
        }).catch(err => console.log(err))
  }

  if (loading) {
    return <h1 className="loading">Loading...</h1>
  }

  return (
    <div className='home'>
      <h2 className='title'>Todo List</h2>

      <Create />

      {todos.length === 0 ? (
        <div className='empty'>
          <h2>No Record</h2>
        </div>
      ) : (
        todos.map(todo => (
          <div className='todo_item' key={todo._id}>
            
            <div className='todo_left' onClick={() => handleEdit(todo._id)}>
              {todo.completed ? 
              <BsFillCheckCircleFill className='icon circle' /> :
              <BsCircleFill className='icon circle' /> }
              <span className={todo.completed ? 'task_text line-through' : 'task_text'}>{todo.task}</span>
            </div>

            <div className='todo_right' onClick={() =>handleDelete(todo._id)}>
              <BsFillTrashFill className='icon trash' />
            </div>

          </div>
        ))
      )}
    </div>
  )
}