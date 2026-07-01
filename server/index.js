import express, { json } from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import TodoModel from './models/todos.js'


dotenv.config()

const PORT = process.env.PORT || 5000

const app = express()
app.use(express.json())
app.use(cors())

app.post('/add', (req, res) => {
    const task = req.body.task
    TodoModel.create({
        task: task
    }).then(result => res.json(result))
    .catch(err =>{
        res.json(err)
        console.log(err)
    })
})

app.get('/get', (req, res) => {
    TodoModel.find({})
    .then(result => res.json(result))
    .catch(err => {
        res.json(err)
        console.log(err)
    })
})

app.put('/update/:id', (req, res) => {
    const id = req.params.id
    TodoModel.findByIdAndUpdate({_id: id}, {completed: true})
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;
    TodoModel.findByIdAndDelete({_id: id})
    .then(() => res.json({message: 'Task deleted successfully'}))
    .catch(err => {
        console.log(err)
        res.json({message: 'error while deleting a task'}, err)
    })
})

mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log('DB connected succesfully')
        app.listen(PORT, () => {
            console.log(`Server started at port: ${PORT}`)
        })
    }).catch (error => console.log({message: 'Error connecting to the DB'}, error))




