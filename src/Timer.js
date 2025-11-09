import { useState,useEffect } from "react";
function Timer(){
    const [count,setCount]=useState(0);

    useEffect(()=>{
       console.log("Component rendered or updated");
    },[count]);

    return(
        <div>
            <h2>Timer Component</h2>
            <p>Count: {count} </p>
            <button onClick={()=>setCount(count+1)}>Increment</button> 
        </div>
    );
}
export default Timer;