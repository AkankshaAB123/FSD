import React from "react";

function DivisionComponent({a,b}){
    if(b===0){
        throw new Error("Division by zero error");
    }
    
    const result=a/b;
    return(
        <div style={{textAlign:"center"}}>
            <h3>Division result:{result}</h3>
        </div>
    );
}

export default DivisionComponent;