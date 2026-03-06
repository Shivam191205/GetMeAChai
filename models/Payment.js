import mongoose from "mongoose";
const { Schema, model } = mongoose;

const PaymentSchema = new Schema({
    user: {
        type: String,required: true
    },
    to_user: {
        type: String, required: true
    },
    o_id:{type:String,required:true},
    amount:{type:Number,required:true},
    message:{type:String},
    createdAt:{type:Date,default:Date.now},
    updatedAt:{type:Date,default:Date.now},
    dont:{type:Boolean,default:false}
})

export default mongoose.models.Payment || mongoose.model("Payment", PaymentSchema)