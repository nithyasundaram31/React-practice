import { useEffect, useState } from "react"
import authServices from "./services/authServices"

function User(){
const[users,setUsers]=useState([]);
const[toggle,setToggle]=useState(false);
const[name,setName]=useState('')
const[editId,setEditId]=useState(null)
  
const handleFetch=async()=>{
    try{
const response= await authServices.getAllUsers();
console.log('get response is:',response.data)
setUsers(response.data)
    }catch(err){
console.log('the get error response is:',err)
    }
}
  useEffect(()=>{
handleFetch();

    },[])
const handleCreate=()=>{
    setToggle(!toggle)
}

const handleButton=async()=>{
    try{

        if(editId!==null){
const editUser=users.map((user)=>user.id===editId?{...user,name}:user)
setUsers(editUser)
setEditId(null)
setUsers
        }else{

             const response= await authServices.createUser({name});
    const userResponse={
        ...response.data, //name:response.data.name we can give like this 
        id:Date.now(),
       
    }
       console.log('name response is:',response.data)
         setUsers((prev)=>[...prev,userResponse])
        
        }
        
         setName('')
      
    }catch(err){
  console.log('name err is:',err)
    }
  
}

const handleEdit=async(id)=>{
    try{

const editUser=users.find((user)=>user.id==id)
console.log('edit user is:',editUser)
if(editUser){
    
    setName(editUser.name) //prefill
    setEditId(id)
    setToggle(true)
}

    }catch(err){
console.log('response edited:',err)
    }
}
const handleDelete=async(id)=>{
    try{
const response=await authServices.deleteUser(id)
// setUsers(response.data)
setUsers(users.filter((user)=>user.id!==id))

console.log('delete response is:',response.data)
    }catch(err){
console.log('delete error is:',err)
    }

}


return(
    <>
    <div className="p-2  flex flex-col  items-center justify-center">
     <div className=" p-6  mb-2  font-bold text-gray-600">Users List</div>
   <button onClick={handleCreate} className="px-4 py-2 bg-green-400 rounded mb-2 transition transform active:scale-90">Create User</button>
  {toggle && (
    <div className=" border p-4 space-x-2 ">
         <input value={name} onChange={(e)=>setName(e.target.value)} className='border px-2 py-2 ' type='text'/>
         <button onClick={handleButton} className="bg-purple-500 px-2 py-2  rounded">{editId?'update':'create'}</button>
    </div>
   
  )}
   <table >
    <thead className="w-[50%] border ">
        <tr>
              <th className="border text-center px-4 py-2">Name</th>
         <th className="border text-center px-4 py-2" >Action</th>
        </tr>
      
    </thead>
    <tbody >
 {users.map((user)=>(
   <tr key={user.id} >

     <td className="border px-4 py-2">{user?.name}</td>
     <td className='border px-4 py-2'>
    <span onClick={()=>handleEdit(user.id)} className="px-2 py-1 rounded text-blue-500  cursor-pointer transform transition active:scale-90 hover:text-blue-700">Edit</span> 
    <span onClick={()=>handleDelete(user.id)} className="px-2 py-1  rounded text-red-500 cursor-pointer transform transition active:scale-90 hover:text-red-700"> Delete</span>
     </td>
  
</tr>

    ) )}
    </tbody>
   </table>
        
   </div>
     </>  
)
}


export default User