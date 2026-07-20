import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()
export const protect=async (req,res,next)=>{
  let token;
  if(req.headers.authorization  && req.headers.authorization.startsWith('Bearer'))
  {
     token=req.headers.authorization.split(' ')[1];
  }
  if(!token)
  {
    return res.status(400).json({message:"not authorized token missing"})
  }
  try{
    const decoded= jwt.verify(token,process.env.JWT_SECRET);
    req.user={id:decoded.id,role:decoded.role};
    next();
  }
  catch(error)
  {
    res.status(401).json({message:'not authroized invalid token'})
  }
};

