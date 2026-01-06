import mongoose from "mongoose"

const productschema = new mongoose.Schema({

},{timestamps:true})

export const product = mongoose.model("product",productschema)