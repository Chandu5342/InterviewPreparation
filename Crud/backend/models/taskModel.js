
import connection from "../db/config"

export const addtask=async ({name,description,marks,userid})=>{
   const [res]=connection.execute(
    'insert into tasks (name,description,marks,userid) values (?,?,?,?)'
    ,[name,description,marks,userid]
   )
   return res;
}

export const gettaskbyuserid=async(userid)=>{
    const [res]=connection.execute(
        'select * from tasks where userid=?',[userid]
    )
    return res;
}

export const gettaskbyid=async(taskid)=>{
    const [res]=await connection.execute(
        'select * from tasks where id=?',[taskid]
    )
    return res;
}

export const deletetaskbyid=async(taskid)=>{
    const [res]=await connection.execute(
        'delete from tasks where id=?',[taskid]
    )
    return res;
}