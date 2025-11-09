import React,{Component} from "react";

class Lifecycleexample extends React.Component{
   constructor(props){
    super(props);
    console.log('M1.Constructor: Component is being created');
    this.state={
        message:'Hello world'
    }
   }
    static getDerivedStateFromProps(props,state){
        console.log('UP2.getDerivedStateFromProps: Sync state to props if needed');
        return null;
    }
    shouldComponentUpdate(){
        console.log('UP3.shouldComponentUpdate: Decide to re-render or not');
        return true;
    }
    getSnapshotBeforeUpdate(prevProps,prevState){
        console.log('UP4.getSnapshotBeforeUpdate: Capture some information before update');
        return null;
    }
    componentDidUpdate(){
        console.log('UP5.ComponentDidUpdate:Component updated');
    }
    handleChangeMessage=()=>{
        this.setState({message:'Hello React'});
    }
   componentDidMount(){
    console.log('M4.ComponentDidMount:Component added to DOM'); 
   }
   componentWillUnmount(){
    console.log('M4.ComponentWillUnmount:Component will be removed');
   }
   render(){
    console.log('UM.Render:Component is rendering');
    return( 
        <div>
            <h3>{this.state.message}</h3>
            <button onClick={this.handleChangeMessage}>Change Message</button>
        </div>  
    );
}
}
export default Lifecycleexample;