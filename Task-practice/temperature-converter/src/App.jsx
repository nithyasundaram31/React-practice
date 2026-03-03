import { useEffect, useState } from "react";
import SearchBtn from "./assets/pages/searchBtn";


function App(){
const[celcious,setCelcious]=useState('')
const[fahrenheit,setFahrenheit]=useState('');
const[time,setTime]=useState(new Date());

useEffect(()=>{
 const timer= setInterval(()=>{
    setTime(new Date())
  },1000)
    return () => clearInterval(timer);
},[])
const handleCelcious=(e)=>{
const value=e.target.value
setCelcious(value)
if(value===''){

}else{let fah=(Number(value)*9/5)+32
setFahrenheit(fah)
}                
}
const handleFahrenheit=(e)=>{
const value=e.target.value
setFahrenheit(value);

if(value){
 let cel=(Number(value)-32)*5/9
setCelcious(cel.toFixed(2))

}
}
  return (
    <>
   <div>Temperature Converter</div>
  <div>Digital Clock: {time.toLocaleTimeString()}</div>
   <br/>
   celcious:<input  type='number' placeholder="Enter the celcious"
   onChange={handleCelcious}  
   />
    <div>{celcious}<span>°C</span> </div>
  
           <br/>
   fahrenheit:<input type='number' placeholder="Enter the fahrenheit"
   onChange={handleFahrenheit}  
   /> 
    <div>{fahrenheit}<span>°C</span></div> 
  <SearchBtn/>
    </>
  )
}

export default App;