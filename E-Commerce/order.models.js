import mongoose from "mongoose"

const orderschema = new mongoose.Schema({

},{timestamps:true})


export const order = mongoose.model("order",orderschema)