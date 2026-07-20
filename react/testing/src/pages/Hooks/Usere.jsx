import { useRef } from "react"

// function Usere()
// {
//     const inref=useRef();
//     const  modinp=()=>{
//         inref.current.value=10;
//     }
//     return(
//         <>
//         <input type="text" ref={inref} ></input>
//         <button onClick={modinp}></button>
//         </>
//     )
// }

// export default Usere


function Usere()
{
    const count=useRef(0);
   function modinp(){
      count.current=count.current+1;
   }

    return(
        <>
        <p>{count.current}</p>
        <button onClick={modinp}></button>
        </>
    )
}

export default Usere