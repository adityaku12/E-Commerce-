import mongoose from "mongoose"

const Categoryschema = new mongoose.Schema({  

         Name:{

         type:String,
         required : true,
         uppercase : true,
 },
         Description:{
             type: String,
             required : true,

 },
          IsActive:{
             type : Boolean,
             default :  true,
             required: true,
 },
           
    },{timestamps:true})


export const Category = mongoose.model("Category", Categoryschema)