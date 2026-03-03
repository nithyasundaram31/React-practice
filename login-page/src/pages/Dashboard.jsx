import { useNavigate } from "react-router-dom";

function Dashboard(){
const navigate=useNavigate();
  

const handleLogout=()=>{

   JSON.parse(localStorage.getItem('currentUser'));
localStorage.removeItem('currentUser');
 navigate('/login')
}
    return(
    <>
<div className="mx-auto w-[40%]">
    <div className=" text-2xl mb-6 text-red-600 bg-red-100 p-6 text-center">welcome Dashboard</div>
    <button onClick={()=>handleLogout()} className="text-xl p-4 m bg-gray-100 rounded tansform transition active:scale-90 hover:bg-gray-200">Logout</button>
  </div>  
    </>)
}

export default Dashboard