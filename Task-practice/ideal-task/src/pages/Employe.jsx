import { useState} from "react"

function Employe(){

const[input,setInput]=useState('');
const[dropDown,setDropDown]=useState('');
const[languages,setLanguages]=useState('');
const[lists,setLists]=useState([]);
const[checkBox,setCheckBox]=useState([])
    const drop=['mr','Mrs','Miss','swetha']
   const submit=(e)=>{
e.preventDefault();
setLists((prevList)=>[...prevList,{name:input, title:dropDown, languages:languages ,checkbox:checkBox}])
console.log('value entered successfully');
setInput('');
setDropDown('');
setLanguages('');
      
   }
console.log(lists)


const handleCheck=(e)=>{
const value=e.target.value;

if(e.target.checked){
    setCheckBox((prevCheck)=>[...prevCheck,value]);
}else{
setCheckBox(checkBox.filter((item)=>item !==value))
}

}
    return (
<>  
<div className="p-4 border w-[90%] mx-auto mt-8">
    <div className="flex  justify-around space-x-16 ">

        <form  onSubmit={submit}>
            {/* input */}
    <div className="flex flex-col gap-4">
   <label className="flex gap-4">Name
    <input className='border p-2' type='text'
    value={input}
    onChange={(e)=>setInput(e.target.value)}
    placeholder="enter the text"/>
   </label>
      
      {/* dropdown */}
 <label  className="flex gap-4">Title

     <select   onChange={(e)=>setDropDown( e.target.value)} className="border w-full ">
         <option value=''>Select</option>
         {drop.map((d,index)=>
         <option key={index} value={d}>{d}</option>)}
   
     {/* <option value='mr'>Mr</option> */}
    </select>
 </label>
   

<label className="flex  gap-4 "> languages
    <div className="flex flex-col ">
<div className="flex">
     <input type='radio' 
  name='lang'
   checked={languages === "Tamil"}
   onChange={(e)=>setLanguages(e.target.value)} value='Tamil'/>Tamil
</div>

 <div className="flex ">
    <input type='radio'
  name='lang'
  checked={languages === "english" }
   onChange={(e)=>setLanguages(e.target.value)} value='english' />English
    </div>      
 
<div className="flex">

    <input type='radio' 
 name='lang' 
 checked={languages === "hindhi"}
  onChange={(e)=>setLanguages(e.target.value)} value='hindhi' />Hindi
    </div>

    
</div>

</label>
<div>

<div className="flex gap-4">CheckBox

      <div className="flex flex-col"> 
  <label className="gap-2">
    <input  checked={checkBox.includes("computer science")}  value='computer science' onChange={handleCheck} type="checkbox" /> Computer Science
  </label>
  <label className="gap-2">
    <input checked={checkBox.includes("It")}   value='It' onChange={handleCheck} type="checkbox" /> IT
  </label>
  <label className="gap-2">
    <input  checked={checkBox.includes("artificial")}  value='artificial' onChange={handleCheck} type="checkbox" /> Artificial
  </label>
</div>
</div>
 

</div>
 
    <button className='border p-1 bg-green-300 gap-2 ' type='submit'>Submit</button>
    </div>
    
</form>

{/* employee details */}
<table className=" border" >
    <thead>
       <tr className="border h-6">
        <th className="border px-2 py-1">Name</th>
         <th className="border px-2 py-1">Title</th>
          <th className="border px-2 py-1">Languages</th>
       </tr>
    </thead>
    <tbody>
           {lists.map((list,index)=>
    
<tr  className='h-6  text-center'   key={index}>   
   
    <td className="border-2 border-r  px-2 py-1">{list.name}</td>
     <td className="border-2  px-2 py-1 ">{list.title}</td>
      <td className={`border-2  px-2 py-1  ${list.languages==='english'?"bg-yellow-500": list.languages==='hindhi'?"bg-green-500":''}`}>{list.languages}</td>
<td className="border-2  px-2 py-1 ">{list.checkbox.join(', ')}</td>

</tr>
)}
    </tbody>

 
</table>
    </div>
    



   
</div>
 
</>
        
    )
}


export default Employe