import React from 'react';

function ArrayComponent(){
    const arr = [10, 20, 30];
    const index = 6;

    if(index >= arr.length || index < 0){
        throw new Error("Array index out of Bound");
    }

    const element = arr[index];

    return(
        <div style={{textAlign:"center"}}>
            <h3>Element at index {index} is: {element}</h3>
        </div>
    )
}

export default ArrayComponent;