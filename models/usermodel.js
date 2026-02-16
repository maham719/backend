import mongoose ,{Schema} from "mongoose";

const userSchema=new Schema({
    fullName:{
        type:String,
        required:true
    },
    userName:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    profilephoto:{
        type:String,
        default:""
    },
    gender:{
        type:String,
        enum:["male","female"],
        required:true
    }

},{timestamps:true})

export const userModel=mongoose.model("user",userSchema)