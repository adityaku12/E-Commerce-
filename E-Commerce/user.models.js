import mongoose from "mongoose"

const userschema = new mongoose.Schema({

},{timestamps:true})

export const user = mongoose.model("user",userschema)