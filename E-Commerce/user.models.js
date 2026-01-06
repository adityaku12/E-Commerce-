import mongoose from "mongoose"

const userschema = new mongoose.Schema({

     UserId:{
         type:String,
         required: true,
         uppercase : true,
         
 },
      Password:{
         type: String,
         required: true,
        
},
       
      
        

},{timestamps:true})

export const user = mongoose.model("user",userschema)