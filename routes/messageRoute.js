import express ,{Router}from 'express'
import { sendMessage } from '../controllers/messageController.js'
import isAuthenticated from '../middleware/isAuthenticated.js'

const msgrouter=Router()

msgrouter.route("/send/:id").post( isAuthenticated,sendMessage)

export default msgrouter