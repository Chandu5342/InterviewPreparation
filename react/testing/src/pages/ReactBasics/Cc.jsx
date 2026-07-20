import { Component } from "react";
//ES6 class
// class Cc extends Component
// {
    
//   render()
//   {
//     return(
//         <>
//           <h1>Cc component</h1>
//            <h1>{this.props.id}</h1>
//           <h1>{this.props.name}</h1>
//           </>
//     )
//   }
// }
// export default Cc



// class Cc extends Component
// {
//     static defaultProps={
//         id:1 ,
//         name:"orey cc"
//     }
//   render()
//   {

//     return(
//         <>
//           <h1>Cc component</h1>
//            <h1>{this.props.id}</h1>
//           <h1>{this.props.name}</h1>
//           </>
//     )
//   }
// }
// export default Cc


//Destructuring Props in Class Component
class Cc extends Component
{
    static defaultProps={
        id:1 ,
        name:"orey cc"
    }
  render()
  {
    const {id,name}=this.props
    return(
        <>
          <h1>Cc component</h1>
           <h1>{id}</h1>
          <h1>{name}</h1>
          </>
    )
  }
}
export default Cc



// Class Component Passing Objects as Props

// class Cc extends Component {
//   render() {
//     const { user } = this.props;
//     return <h1>Class: {user.id} - {user.name}</h1>;
//   }
// }