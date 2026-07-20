import connection from "../db/config.js"

export const createUser=async ({username,password,email,role})=>{
    console.log(username,password,email,role)
    const [result]=await connection.execute(
        'insert into users (username,password,email,role) values (?,?,?,?)',
        [username,password,email,role]
    )
  return result;
}

export const findUserByEmail=async({email})=>{
   const [result]=await connection.execute(
    'select * from users where email=?'
    ,[email]
   )
   console.log(result)
   return result[0]
}