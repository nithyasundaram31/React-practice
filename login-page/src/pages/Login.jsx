import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

function Login(){
     const [email,setEmail]=useState('');
      const [password,setPassword]=useState(''); 
       const navigate=useNavigate();

       const handleLogin=(e)=>{
e.preventDefault()
let user=JSON.parse(localStorage.getItem("users"))||[]
console.log(user)
const data=user.find((u)=>u.email===email&& u.password===password)
if(data){
   navigate("/dashboard")
}else{
   alert("credentials is wrong .login failed")
}

setEmail("");
setPassword("")
        
       }

    return(
    <>
<div className="p-4 ">
        <div className="w-[40%] mx-auto mt-12">
         <form onSubmit={handleLogin} >
            <div className="border p-4  flex flex-col gap-3  ">
         <input  value={email} onChange={(e)=>setEmail(e.target.value)}  className='border p-2' type='text' placeholder="email"/> 
         <input  value={password}  onChange={(e)=>setPassword(e.target.value)} className='border p-2' type='password' placeholder="Password"/>   
<button type='submit' className="p-2 text-white bg-blue-500 transform transition active:scale-90">Login</button>
       <div className="text-center">Don't you have an account? <Link className='text-blue-700 underline hover:text-blue-500' to='/'>Signup</Link></div>     
            </div>
      
        </form> 

        </div>
       
    </div>    
    </>
    )
}

export default Login