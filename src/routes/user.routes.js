import express from 'express'
const authRouter =express.Router()
import { registerController, verifyEmail } from "../controller/auth.controller.js"
import { registerValidators } from '../validators/validatores.js'
authRouter.post("/register",registerValidators,registerController,)

authRouter.get("/verify-email",verifyEmail)

 
export default authRouter