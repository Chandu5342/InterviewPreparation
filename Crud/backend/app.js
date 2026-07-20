import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authrouter from './routes/authroutes.js'
import { protect } from './middleware/authmiddleware.js'
import { authorize } from './middleware/rolemiddleware.js'

const app=express()
app.use(cors())
app.use(express.json())
app.use('/api/auth',authrouter)
app.get('/hello',protect,authorize('admin'),(req,res)=>{
    res.send("valid")
})
app.get('/',(req,res)=>{
    res.status(200).json({message:"backend run successfully"})
})

export default app