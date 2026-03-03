import { useState } from 'react'

import './App.css'

function App() {
  const [increase, setIncrease] = useState(0);
  const[decrease,setDecrease]=useState('none');
  const[position,setPosition]=useState({x:0,y:0},"")

  const handleIncrease=()=>{
    setIncrease((count)=>count+1)
  }                              

  const handleDecrease=()=>{
 setDecrease(increase-1)
  }

  const handleMove=()=>{
    const randomX=Math.floor(Math.random()*200)-100;
     const randomY=Math.floor(Math.random()*100)-50;
     setPosition({x:randomX,y:randomY})
  }
  return (
    <>
      <div>
       
      <h1 className='text-blue-600'>Counter Task</h1>
        <span>Previous:</span> <button onMouseEnter={handleMove} style={{
  transform: `translate(${position.x}px, ${position.y}px)`
}} className='fun-button  transition-all duration-500 ease-in-out
 bg-red-500 p-2' onClick={handleDecrease}>{decrease}</button>
         <span>Current:</span> <button onClick={handleIncrease}>{increase}</button>
      </div>
    </>


  )
}

export default App
