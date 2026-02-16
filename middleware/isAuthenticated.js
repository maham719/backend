import jwt from "jsonwebtoken"
import ENV from "../constants/index.js"
const isAuthenticated=async(req,res,next)=>{
    try {
        const token=req.cookies.token
        console.log(token,"from isauthenticated")
        if(!token){
        return  res.status(401).json({message:"user is not authenticated"})

    }
    const decode=await jwt.verify(token,ENV.SECRET_KEY)
    console.log(decode,"decoded")
    if(!decode){
        return res.status(401).json({message:"invalid token"})
    }
    req.id=decode.id
        next()
    } catch (error) {
        console.log(error)
    }
}
export default isAuthenticated