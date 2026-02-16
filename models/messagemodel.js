import mongoose,{Schema} from 'mongoose'

const messageSchema=new Schema({
    senderID:{
        type:Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    recieverID:{
        type:Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    message:{
        type:String,
        required:true
    }
},{timestamps:true})

export const messageModel=mongoose.model("message",messageSchema)