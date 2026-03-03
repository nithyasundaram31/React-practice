import { useEffect, useState } from "react"

function SearchBtn(){
    const[search,setSearch]=useState('');
    const[dropDown,setDropDown]=useState('');
    const[objDrop,setObjDrop]=useState('');
    const[radio,setRadio]=useState('');
   
let array=["apple","mango","grapes","straberry","pineapple","orange","watermelon","banana","custardapple"]
let drop=["potato","tomato","cabagge","onion","rawBanana","beans","pea","carrot","beetroot","tomato","cabagge","onion","tomato","cabagge","onion","raw banana","beans","pea"]

let arrObj=[
 {id:1, name:"A",course:"IT"},
 {id:2, name:"B",course:"Cs"},
  {id:3, name:"C",course:"data science"},
   {id:4, name:"B",course:"python"},
    {id:5, name:"C", course:"java"},
    {id:6, name:"A",course:"Angular"},
]

   let filterArray=array.filter((item)=>item.includes(search))
let UniqueDrop=[...new Set(drop)];
let names=[...new Set(arrObj.map((obj)=>obj.name))]



return(
        <>
<div className="text-green-500 text-xl  ml-4">search fruits</div>
<input  className='p-2 border ml-4 rounded w-1/2' value={search} onChange={(e)=>setSearch(e.target.value)} type='text' placeholder='search...'/>
{filterArray.map((list,index)=>
<div key={index}>
    <div>{list}</div>
</div>)}

<div className="text-red-500 text-xl ml-4">Dropdown vegitables</div>
<select className="ml-4 p-4 border" value={dropDown} onChange={(e)=>setDropDown(e.target.value)}>
    {UniqueDrop.map((d,index)=>
     <option  key={index} value={d}>{d}</option>)} 
</select>
<div className="ml-4 mb-6 text-purple-500 text-xl">Array and object with dropdown</div>
<select className="ml-4 p-4 border" value={objDrop} onChange={(e)=>setObjDrop(e.target.value)}>
    {names.map((o,index)=>
     <option  key={index} value={o}>{o}</option>)} 
</select>
 
<div className="text-xl ml-4 text-yellow-500">Radio Button</div>
{arrObj.map((r,index)=>
<div key={index}>
    <input type="radio" checked={radio==r.course} name='course' value={r.course} className="border ml-4" onChange={(e)=>setRadio(e.target.value)}/>{r.course}
</div>)}

         </>
    )
}
export default SearchBtn