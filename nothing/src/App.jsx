import Buttons from "./component/Button";
import Button from "./component/buttons";
import { Fest } from "./component/fest";
import Profile from "./component/Profile"
import Todo from "./component/Todo";
import UsState from "./component/UsState";
import actorsName from "./component/actorsName";

function App() {
         const name = "great";
           
   const todate = (Date) => {
        return Intl.DateTimeFormat("en-US",{weekday:"long"}).format(Date)
    };
    const butt =() => {
      return(
                  <div>
                                        <button style={{boxSizing:"20px",}} label={`click me`} ></button>

                  </div>

      )
    }
    const alerting = (event) => {
         alert(' cliked')
console.log(event)
event.target.innerText = "you bin"
    }
  return (   
    <div>
      <Profile />
      <Profile />
      <Profile />
      <Profile />
      <Profile />
      <Button />
      <Todo 
      userName= {name}
      DateTim = {todate} />
      <Todo 
      userName= "loard"
      DateTim = {todate} />
      <Fest />
      <div>
        <Buttons label={`het bto`} altfn = {alerting}/>
      </div>
      <UsState />
      <actorsName />
    
    </div>
  );
};

export default App;
