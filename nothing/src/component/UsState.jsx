import React, { useState } from "react";
import { actorsName } from "./actorsName";

export default function UsState() {
    const [index, setindex] = useState(0)
    const [showMore , setshowMore] = useState(false)
    function handlClick() {
    setindex(index + 1)
    console.log(index,"inside fn")
  }
console.log(index,"outside fn")
  let actors = actorsName[index];
    return (
        <>
    <h2>
        <i>{actors.name}</i>of 
         {actors.role}
    </h2>
    <h4>
        ({index +1} of {actorsName.length})
    </h4>
    <button onClick={()=> setshowMore(!showMore)}>{showMore ? "show less" : "show More"}</button>
    {
    showMore && 
    <>
    <img src={actors.url} width="200"/>
    </>
}
    <h3>
        {actors.description}
    </h3>
        <button onClick={handlClick}>Next page</button>
        </>
    );
}
