import { useEffect, useState } from "react"

function CustomHok(url)
{
   const [data,setdata]=useState(null);
   const [loading,setloading]=useState(true);
   useEffect(()=>{
      fetch(url).
      then(res=>res.json()).
      then(info=>{setdata(info);setloading(false)});
   },[url])
    return {data,loading}
}
export default CustomHok