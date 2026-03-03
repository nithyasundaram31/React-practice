import { useState } from "react";

function Form(){
const[text,setText]=useState('');
const[courses,SetCourses]=useState('');
const[radio,setRadio]=useState('');
const[checkBox,setCheckBox]=useState([]);
const[lists,setLists]=useState([]);

    const studentsData = [
  { id: 1, name: "Arun", gender: "Male", course: "IT", city: "Chennai", skills: ["React", "Node"] },
  { id: 2, name: "Priya", gender: "Female", course: "CS", city: "Madurai", skills: ["Python", "Django"] },
  { id: 3, name: "Karthik", gender: "Male", course: "Data Science", city: "Coimbatore", skills: ["ML", "Python"] },
  { id: 4, name: "Divya", gender: "Female", course: "IT", city: "Salem", skills: ["React", "MongoDB"] },
  { id: 5, name: "Rahul", gender: "Male", course: "Mechanical", city: "Trichy", skills: ["AutoCAD"] },
  { id: 6, name: "Sneha", gender: "Female", course: "CS", city: "Chennai", skills: ["Java", "Spring"] },
  { id: 7, name: "Vijay", gender: "Male", course: "IT", city: "Madurai", skills: ["Angular", "Firebase"] },
  { id: 8, name: "Meena", gender: "Female", course: "Data Science", city: "Coimbatore", skills: ["R", "Statistics"] },
  { id: 9, name: "Suresh", gender: "Male", course: "Civil", city: "Salem", skills: ["Design"] },
  { id: 10, name: "Anitha", gender: "Female", course: "IT", city: "Trichy", skills: ["React", "Redux"] },
  { id: 11, name: "Bala", gender: "Male", course: "CS", city: "Chennai", skills: ["C++", "DSA"] },
  { id: 12, name: "Kavya", gender: "Female", course: "Mechanical", city: "Madurai", skills: ["SolidWorks"] },
  { id: 13, name: "Ramesh", gender: "Male", course: "Data Science", city: "Coimbatore", skills: ["TensorFlow"] },
  { id: 14, name: "Latha", gender: "Female", course: "IT", city: "Salem", skills: ["HTML", "CSS"] },
  { id: 15, name: "Prakash", gender: "Male", course: "Civil", city: "Trichy", skills: ["Site Planning"] },
 
];

let data=[...new Set(studentsData.map((item)=>item.course))];
let genderData=[...new Set(studentsData.map((g)=>g?.gender))];
let skills=[...new Set(studentsData.map((box)=>box?.skills).flat())]   //nestedarray of skills so we use flat to [reacr,c++] like to to bring
const handleSkillChange = (skill) => {
  setCheckBox((prev) => {
    if (prev.includes(skill)) {
      return prev.filter((s) => s !== skill); // remove
    }
    return [...prev, skill]; // add
  });
};

const handleSubmit=(e)=>{ 
e.preventDefault()
let newData={
    name:text,
    course:courses,
    gender:radio,
    skills:checkBox
}
setLists((prev)=>[...prev,newData])
}

    return(<>
    <div className="p-4 ">
        <form  onSubmit={handleSubmit} className="border p-6 w-[50%] h-auto  mx-auto mt-6">
           <label>Name:</label>
             <input  value={text} onChange={(e)=>setText(e.target.value)} className="border w-full mb-4 p-2 " type='text'/>

               <label>course:</label>
              <select value={courses} onChange={(e)=>SetCourses(e.target.value)}className="border w-full p-2 mb-2">
             {data.map((d)=>
             <div key={d.id}>
                  <option value={d}>{d}</option>
             </div>)
           }
               
              </select >
              <div className="flex gap-2">
                 <label>Gender:</label>
                {genderData.map((r)=>
                <div  key={r.id}>
              <input  name='gender'  checked={radio==r}  value={r} onChange={(e)=>setRadio(e.target.value)}className="p-2 mb-2 " type='radio'/>{r}
               
                </div>)}
              </div>
               
            
            <div className="flex  flex-wrap gap-2  mb-2"  >
                <label>Skills  </label>
              {skills.map((c)=>
            <div  className='flex items-center ' key={c.id}>
             
            <input checked={checkBox.includes(c)} onChange={() => handleSkillChange(c)} className='p-2 mb-2 mt-2 ' type='checkbox'/>{c}
              
            </div>)}
            </div>
              
                
            
              <button  className='bg-green-500 p-2 w-full mb-2 text-white text-center transform transition active:scale-90' type='submit'>Submit</button>
             
        </form>
<div >lists</div>
{lists.map((list,index)=>
<div key={index}>
    <div>{list.name}</div>
     <div>{list.course}</div>
      <div>{list.gender}</div>
       <div>{list.skills.join(',')}</div>
</div>)}
    </div>
    </>)
}

export default Form