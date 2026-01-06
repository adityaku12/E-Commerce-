import mongoose from "mongoose"
const OrderitemSchema =new mongoose.Schema({
     productId:{
         type: mongoose.Schema.Types.ObjectId,
         ref: "product",
     },
      Quantity:{
         type: Number,
         required: true,

      }
})
const orderschema = new mongoose.Schema({
     OrderId:{
          type: String,
           required: true,
           default : 0,

},
     Orderitems:{
         type: String,
         type:[OrderitemSchema]

},
      Address:{
         type: String,
         requieed: true,
},
       Status:{
         type: String,
         enum:["PENDING","CANCELLED","DELIVERED"],
         default:"PENDING",
         
},
    
      

},{timestamps:true})


export const order = mongoose.model("order",orderschema)