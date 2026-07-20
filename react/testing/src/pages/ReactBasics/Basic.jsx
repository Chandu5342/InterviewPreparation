import Cc from "./Cc";
import ClsState from "./ClsState";
import CondRend from "./CondRend";
import Fc from "./Fc";
import Mp from "./Mp";
import Statem from "./Statem";
import Tasks from "./Tasks";

function Basic()
{
    let obj={id:1,name:30}
    return(
        
        <>
          {/* <Fc id="2" name="fc"></Fc>
          <Cc id="1" ></Cc> */}

         {/* <Fc {...obj}></Fc>  proops spread  */ }
         {/* <Fc onClick={()=>{alert('hello')}}></Fc> */}
         {/* <Fc id="y" name="hellllo"></Fc> */}
         <Statem></Statem>
         <ClsState></ClsState>
         <Mp></Mp>
         <CondRend isflag={0}> </CondRend>
         <Fc id="1" name={"chandu"} age="21"></Fc>
         <Tasks></Tasks>
        </>
    )
}

export default Basic