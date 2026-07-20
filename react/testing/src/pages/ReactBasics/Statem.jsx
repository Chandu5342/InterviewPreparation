import { useState } from "react"

// function Statem()
// {
//     let [c,setc]=useState(0)
//     const clicked=()=>{
//         setc(c+1)
//     }
//     return(
//         <>
//         <p>{c}</p>
//           <button  onClick={clicked}>clk me </button>
//         </>
//     )
// }
// export default Statem


//obj state 
function Statem()
{
    let [user,setuser]=useState({id:0,name:"",age:0})

    const handlechange=(e)=>{
       const {name,value}=e.target 
       setuser({...user,[name]:value})
    }
   return(
    <>
       <input type="number"
         onChange={handlechange}
         name="id"
         value={user.id}></input>
        <input type="text"
         onChange={handlechange}
         name="name"
         value={user.name}></input>
          <input type="number"
          name="age"
         onChange={handlechange}
         value={user.age}></input>
    </>
   )
}
export default Statem