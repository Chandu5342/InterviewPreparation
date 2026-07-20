import { createUser, findUserByEmail } from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config();
export const register=async(req,res)=>{
    try{
     const {name,email,password,role}=req.body;
     console.log("calling")
    const userdata=await findUserByEmail({email});
    console.log(userdata)
    if(userdata)
    {
        return res.status(400).json({message:"user is already registerd"})
    }
    const hashpsw=await bcrypt.hash(password,10);
    const result=await createUser({username:name,password:hashpsw,email,role});
    res.status(200).json({message:"registred successfully",id:result.insertId})
    }
    catch(error)
    {
        res.status(500).json({error:error.message})
    }
   
}

export const login=async(req,res)=>{
  try{
   const {email,password}=req.body;
   const user=await findUserByEmail({email});
   if(!user){return res.status(400).json({message:"please register"})}

   const ismatch=await bcrypt.compare(password,user.password);
   if(!ismatch){return res.status(400).json({message:"incorrect password"})}
   const token=jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET,{expiresIn:'8h'});
   res.status(201).json({message:"login successfully",token,role:user.role,userId:user.id});
  }
  catch(error)
  {
    console.log(error.message);
    res.status(500).json({error:error.message})
  }
}   