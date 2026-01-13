import React from "react";
import Button from "./buttons";
export default function Buttons({label,altfn}){
    
    return(<button onClick={altfn}>{label}</button>) 
}
