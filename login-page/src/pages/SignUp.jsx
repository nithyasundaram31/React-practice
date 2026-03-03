import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";

function SignUp(){

    const [name,setName]=useState('');
     const [email,setEmail]=useState('');
      const [password,setPassword]=useState(''); 
       const navigate=useNavigate();

      const handleSubmit=(e)=>{
  e.preventDefault();
 const user={
    name,
    email,
    password
}

const data=JSON.parse(localStorage.getItem('users'))||[]
const storeData=data.find((e)=>e.email===email)
if(storeData){
    alert("user name already exists");
    return;
}else{
    data.push(user)
    localStorage.setItem("users",JSON.stringify(data));
}

  setName('');
  setEmail('');
  setPassword('')
  localStorage.setItem("currentUser", JSON.stringify(user)); //single user for logout
  navigate('/login')
      }
    return(
        <>
    <div className="p-4 ">
        <div className="w-[40%] mx-auto mt-12">
         <form onSubmit={handleSubmit} >
            <div className="border p-4  flex flex-col gap-3  ">
  <input   value={name} onChange={(e)=>setName(e.target.value)} className='border p-2' type='text' placeholder="Name"/> 
         <input  value={email} onChange={(e)=>setEmail(e.target.value)}  className='border p-2' type='text' placeholder="email"/> 
         <input  value={password}  onChange={(e)=>setPassword(e.target.value)} className='border p-2' type='password' placeholder="Password"/>   
<button type='submit' className="p-2 text-white bg-blue-500 transform transition active:scale-90">SignUp</button>
       <div className="text-center">Already have an account? <Link className='text-blue-700 underline hover:text-blue-500' to='/login'>Login</Link></div>     
            </div>
      
        </form> 

        </div>
       
    </div>    
        </>
    )
}

export default SignUp