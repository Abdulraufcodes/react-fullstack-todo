import express from 'express'
import mongoose from 'mongoose' 
import { Todo } from './models/todos.js'
import cors from 'cors'

const conn = await mongoose.connect('mongodb://localhost:27017/MERNtodo')

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

app.get('/',(req, res)=>{
    res.send('success')
})

app.post('/todos',async (req, res)=>{
    if(req.body.desc.trim() !== ""){
    await Todo.create({desc:req.body.desc.trim()})
    res.send('Todo inserted successfully')
    }else{
        res.status(400).send('Todo cannot be empty')
    }
})

app.get('/todos', async(req, res)=>{
    let todos = await Todo.find({})
    res.json(todos)
})

app.delete('/todos/:id',async(req,res)=>{
    await Todo.findByIdAndDelete(req.params.id)
    res.send('deleted successfully')
})

app.patch('/todos/:id',async (req, res)=>{
    let id = req.params.id
    let body = req.body
    await Todo.findByIdAndUpdate(id, body)
    res.send('updated successfully')
})

app.listen(port, ()=>{
    console.log(`app listening on port ${port}`);
})