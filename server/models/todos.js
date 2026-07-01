import mongoose from 'mongoose'

const todoSchema = mongoose.Schema({
    task: {
        type: String,
    },
    completed: {
            type: Boolean,
            default: false
        }
})
const TodoModel = mongoose.model('todo2', todoSchema)
export default TodoModel;