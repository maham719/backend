import mongoose,{Schema} from "mongoose";

const convoSchema=new Schema({
    participents:[{
        type:Schema.Types.ObjectId,
        ref:"user"
    }],
    messages:[{
        type:Schema.Types.ObjectId,
        ref:"message"
    }]
},{timestamps:true}
 )

export const convoModel=mongoose.model("conversation",convoSchema)