import { addtask } from "../models/taskModel";

export const Createtask=async(req,res)=>{
    const {name,description,marks,userid}=req.body;
    try{
        const result=await addtask({name,description,marks,userid});
        res.status(200).json({message:"created",id:result.insertId})   
    }
    catch(error)
    {
        res.status(500).json({error:error.message})
    }
}

