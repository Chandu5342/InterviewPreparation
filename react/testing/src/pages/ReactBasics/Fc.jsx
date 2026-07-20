// function Fc({id,name})
// {
//     return(
//         <>
//            <h1>this is the functional component {id} {name} </h1>
//         </>
//     )
// }
// export default Fc

import { useState } from "react"


// function Fc({id,name="orey"})
// {
//     return(
//         <>
//            <h1>this is the functional component {id} {name} </h1>
//         </>
//     )
// }
// export default Fc



//Passing Objects as Props
// function Fc({id,name})
// {
//     return(
//         <>
//             <p>{id==1?'hai':'bye'}</p>
//            <h1>this is the functional component {id} </h1>
//         </>
//     )
// }
// export default Fc

//using functon as a prop
// function Fc({onClick})
// {
//     return(
//         <button onClick={onClick}>hai</button>
//     )
// }

// export default Fc


//prop types
// import PropTypes from 'prop-types'
// function Fc({id,name})
// {
//     return(
//         <>
//           <h1>Fc {id} {name}</h1>
//         </>
//     )
// }

// Fc.propTypes={
//     id:PropTypes.number,
//     name:PropTypes.string.isRequired
// }
// export default Fc


// Props & State:

// Create a UserCard component that takes name, age, and email as props.

// Add a button to toggle "Follow" / "Unfollow" using state.

function Fc({name,age,eamil})
{
    let [ft,setft]=useState("clk")
    const handlechange=()=>{
        if(ft=='clk')
        {
          setft("buff")
        }
        else{
            setft("clk")
        }
    }
    return(
        <>
          <p>{name}{age}{eamil}</p>
          <button onClick={handlechange}>{ft}</button>
        </>
    )
}

export default Fc


 //List Rendering & Conditional Rendering:

// Render a list of tasks with checkboxes.

// If a task is completed, show it in green; otherwise red.

// Show a message “All tasks done!” if all are completed.

// JSX & Expressions:

//Display a greeting message dynamically based on current time (morning/afternoon/night).