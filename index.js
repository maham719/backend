import express from 'express'
import connectDB from './config/database.js'
import router from './routes/userRoute.js'
import cookieParser from 'cookie-parser'
import msgrouter from './routes/messageRoute.js'

const app=express()
app.use(express.json())
app.use(cookieParser())
//routes
app.use("/api/v1/user",router)
app.use("/api/v1/message",msgrouter)
app.listen(3002,async()=>{
await connectDB()
console.log("running on port 3002")
})