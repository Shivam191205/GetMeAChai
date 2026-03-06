import mongoose from "mongoose";
const { Schema, model } = mongoose;

const UserSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String, required: true
    },
    username: {
        type: String, required: true
    },
    profilepic: {
        type: String
    },
    coverpic: { type: String},
    razorpayid: { type: String },
    razorpaysecret: { type: String }
})

export default mongoose.models.User || mongoose.model("User", UserSchema)