import { use, useEffect, useState } from "react"



// function Useefct()
// {
//     let [users,setusers]=useState([])

//     useEffect(()=>{
//         fetch('https://jsonplaceholder.typicode.com/users')
//         .then(res=>res.json())
//         .then(data=>setusers(data))
//     //effect code
//     return()=>{
//         //cleanup code
//     }
//     },[])
//     return(
//         <>
//           <ul>
//             {
//                 users.map(user=>(
//                    <li key={user.id}>{user.name}</li>
//                 ))
//             }
//           </ul>
//         </>
//     )
// }
// export default Useefct

function Useefct()
{
    let [users,setusers]=useState([])

    useEffect(()=>{
       const timer=setInterval(() => {
          console.log("tick")
       }, 1000);
       
    return()=>{
        clearInterval(timer)
        //cleanup code
    }
    },[])
    return(
        <>
          <ul>
            {
                users.map(user=>(
                   <li key={user.id}>{user.name}</li>
                ))
            }
          </ul>
         
        </>
    )
}
export default Useefct