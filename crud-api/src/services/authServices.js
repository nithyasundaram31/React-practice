import instance from "./instance"

const authServices={

   createUser:async(userData)=>{
  return await instance.post('/users',userData)
   },
   getAllUsers:async()=>{
    return await instance.get('/users')
   },
   updateUser:async(id,userData)=>{
    return await instance.put(`/users/${id}`,userData)
   },
   deleteUser:async(id)=>{
return await instance.delete(`/users/${id}`)
   }
}

export default authServices