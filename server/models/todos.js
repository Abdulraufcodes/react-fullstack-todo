import mongoose, { Schema } from "mongoose";
import { type } from "node:os";

const TodoSchema = new Schema({
    desc : {type:String, required: true},
    isCompleted:{type:Boolean, default:false},
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
},{
    timestamps:true
})

export const Todo = new mongoose.model('Todo',TodoSchema)