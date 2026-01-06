import mongoose from "mongoose"

const productschema = new mongoose.Schema({
  ProductID:{
      type: String,
     required : true, 
       unique : true,
    uppercase : true,
},
    Description:{
         type: String,
         required : true,
         uppercase :true,
         unique :true

 },
    productImage :{
          type:mongoose.Schema.Types.ObjectId,
          ref : "order"
 }, 
     Stock:{
          type :Number ,
          default: 0,
           
},
      Category:{
         type:mongoose.Schema .Types.ObjectId,
         ref: "Category",
},
     
       Address :{
        type : String,
        required: true,
        uppercase : true,

},
    Owner :{
         type:mongoose.Schema . Types.ObjectId,
          ref: "user",
         required: true,   
    },

},{timestamps:true})

export const product = mongoose.model("product",productschema)