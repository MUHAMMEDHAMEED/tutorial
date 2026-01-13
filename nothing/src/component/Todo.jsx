import React from "react";
 
export default function Todos ({userName,DateTim})  {
    
 const days =(Date) => {
    
             Intl.DateTimeFormat("en-US",{getYear:"long"}).format(Date)
            
 };
  
    return(
        <div>
         <input type="text" placeholder="Name" />
        <h1 style={{backgroundColor:"red",color:"white",fontStyle:"oblique"}}>how are you {userName} today is {DateTim(new Date())} </h1>
                      <h1>is a good day{days(new Date())}</h1>

        </div>
    );
}