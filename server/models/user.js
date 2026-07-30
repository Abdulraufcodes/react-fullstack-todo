import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    name: {type:String, required:true, trim:true},
    email: {type:String, required:true, trim:true, lowercase:true, unique:true, minlength:4, maxlength:25},
    password: {type:String, required: true, minlength:5}
},{
    timestamps:true
})

export const  User = new mongoose.model('User',userSchema)