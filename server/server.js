import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import mongoose from 'mongoose'
import { Todo } from './models/todos.js'
import cors from 'cors'
import authRoutes from './routes/authRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'

const conn = await mongoose.connect(process.env.MONGO_URI)

const app = express()
const port = process.env.PORT

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('success')
})

//todo routes
app.use('/todos',todoRoutes)

//authentication
app.use('/auth', authRoutes)

app.listen(port, () => {
    console.log(`app listening on port ${port}`);
})