import express from 'express'
import mongoose from 'mongoose'
import { Todo } from '../models/todos.js'
import authMiddleware from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', authMiddleware, async (req, res) => {
    try {
        if (!req.body.desc) {
            return res.status(400).send({ message: 'Invalid todo entered' })
        }
        if (req.body.desc.trim() !== "") {
            await Todo.create({ desc: req.body.desc.trim(), user: req.user.userId })
            return res.status(201).send({ message: 'Todo inserted successfully' })
        } else {
            return res.status(400).send({ message: 'Todo cannot be empty' })
        }
    }
    catch (err) {
        console.log(err)
        res.status(500).send({ message: 'Internal server error' })
    }
})

router.get('/', authMiddleware, async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.user.userId })
        return res.json(todos)
    }
    catch (err) {
        console.log(err)
        return res.status(500).send({ message: 'Unable to fetch Todos' })
    }
})

router.delete('/:id',authMiddleware, async (req, res) => {
    try{
        // await Todo.findByIdAndDelete(req.params.id)
    if(!req.params.id){
        return res.status(400).send({message: 'Invalid todo id'})
    }
    const todoId = req.params.id
    const deleted = await Todo.findOneAndDelete({user:req.user.userId, _id:todoId})
    if(!deleted){
        return res.status(400).send({message: 'Not a valid Todo to delete'})
    }
    return res.status(200).send({message:'deleted successfully'})
    }
    catch(err){
        console.log(err)
        return res.status(500).send({message:'Internal server error'})
    }
})

router.patch('/:id', authMiddleware, async (req, res) => {
    try {
        const id = req.params.id
        // const body = req.body

        const update = {}
        if(req.body.desc !== undefined){
            const desc = req.body.desc.trim()
            if(!desc){
                return res.status(400).send({message:'todo cannot be empty'})
            }
            update.desc = desc
        }
        if(req.body.isCompleted !== undefined){
            update.isCompleted = req.body.isCompleted
        }
        //check if both fields are empty to prevent clearing todo
        if(Object.keys(update).length === 0){
            return res.status(400).send({ message: "Nothing to update" });
        }
        
        // await Todo.findByIdAndUpdate(id, body)
        const updatedTodo = await Todo.findOneAndUpdate({ _id: id, user: req.user.userId }, update)
        if (!updatedTodo) {
            return res.status(404).send({message: 'Invalid todo to update'})
        }
        return res.send('updated successfully')
    }
    catch (err) {
        console.log(err)
        return res.status(500).send({ message: 'Internal server error' })
    }
})

export default router