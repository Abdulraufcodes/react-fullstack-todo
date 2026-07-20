import mongoose, { Schema } from "mongoose";
import { type } from "node:os";

const TodoSchema = new Schema({
    desc : String,
    isCompleted:{type:Boolean, default:false}
})

export const Todo = new mongoose.model('Todo',TodoSchema)