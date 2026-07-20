import { use, useMemo, useState } from "react"

function Usm()
{
    const [n,setn]=useState(5)
    const factmemo=useMemo(()=>{
        console.log("calling")
        let res=1;
        for(var i=1;i<=n;i++)
        {
            res=res*i 
        }
        return res
    },[n])
    return(
        <>
        {factmemo}
        </>
    )
}
export default Usm