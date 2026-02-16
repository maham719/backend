import { convoModel } from "../models/conversationmodel.js"
import { messageModel } from "../models/messagemodel.js"

export const sendMessage=async(req,res)=>{
    try {
        const senderID = new mongoose.Types.ObjectId(req.id)
const recieverID = new mongoose.Types.ObjectId(req.params.id)
        const {message}=req.body
        let getConversation=await convoModel.findOne({
            participents:{$all:[senderID,recieverID]}
        })
        if(!getConversation){
            getConversation=await convoModel.create({
                participents:[senderID,recieverID]
            })
        }
        const newMessage=await messageModel.create({
      senderID,
      recieverID,
      message
        })
        if(newMessage){
    getConversation.messages = getConversation.messages || [];
    getConversation.messages.push(newMessage._id);
        }

        await getConversation.save()

    return res.status(201).json({
            message:"message sent successfully"
        })
    } catch (error) {
        console.log(error)
    }
}