import { useEffect, useState } from "react"

function App(){

const[input,setInput]=useState('');
const[items,setItems]=useState([]);
const[edit,setEdit]=useState(null)

   const handleClick=()=>{
    if(edit!==null){
      // UPDATE
    setItems(items.map((item, i) =>    //immutable means state change if we use map it give new id did not affter original array
      i === edit ? input : item
    ))
    setEdit('')
  } else {
    // ADD
    setItems([...items, input])
  }
  setInput('')
    
console.log('input added',input)


  }

 
   
  const handleDelete=(index)=>{
setItems(items.filter((_,i)=>i!==index))
console.log('item deleted')
  }
  
  const handleEdit=(index)=>{
    const updated=items[index]
setInput(updated)
setEdit(index)
console.log('its is edited')
 
  }

  return(
    <>
    
    <div className=" p-4 text-xl mb-4  bg-red-400 text-gray-800 font-semibold text-center">Crud</div>
   <div className="p-4 flex gap-4 mb-4">
     <input  value={input} onChange={(e)=>setInput(e.target.value)} className=" p-2 w-[50%] border border-black" type='text' placeholder="enter "/>
     <button onClick={handleClick}  className="bg-green-500 px-6 py-2 transform transition active:scale-90">Add</button>
   </div>
   <div>Name List</div>
   {items.map((item,index)=>
  <div  key={index}>
    <div  className=" flex mb-2">
      <div>{index+1}. {item}</div>
      <div className="flex gap-2 ">
     <button onClick={()=>handleEdit(index)} className="bg-blue-400 px-2 py-1 ">Edit</button>
   <button onClick={()=>handleDelete(index)} className="bg-red-400 px-2 py-1 ">Delete</button>
  </div>
    </div>
  
  
 
  </div>
  )}
   
   
    </>
  )
}

export default App