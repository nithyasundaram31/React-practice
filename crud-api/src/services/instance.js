import axios from "axios"

const baseURL='https://jsonplaceholder.typicode.com'
const instance=axios.create({
  baseURL,
  timeOut:2000,
  headers:{
    'Content-Type':'application/json'
  },
 withCredentials:true,
})




export default instance