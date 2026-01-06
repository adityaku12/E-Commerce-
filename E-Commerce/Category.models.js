import mongoose from "mongoose"

const Categoryschema = new mongoose.Schema({

},{timestamps:true})


export const Category = mongoose.model("Category", Categoryschema)