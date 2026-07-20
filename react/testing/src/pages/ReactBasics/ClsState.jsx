import { Component } from "react";

class ClsState extends Component
{
    constructor(props)
    {
        super(props)
        this.state={count:0}
    }
    increment=()=>{
            this.setState({count:this.state.count+1})
    }
    render(){
        return(
            <>
            <p>{this.state.count}</p>
            <button onClick={this.increment}>clk me</button>
               
            </>
        )
    }
}

export default ClsState