import React from "react";

function DepartmentList(){
    const departments=["CS","IS","CIVIL","EEE"];
    return(
        <div>
            <h2>Department List</h2>
            <ul>
                {departments.map((dept,index)=>(
                    <li key={index}>{dept}</li>
                ))}
            </ul>
        </div>
    );
}

export default DepartmentList;