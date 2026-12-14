import {useState } from "react"
import axios  from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    let [username,setusername]=useState("")
    let [password,setpassword]=useState("")
    let [error,seterror]=useState("")

    let navigate=useNavigate()

    async function uservalidate() {
        if (username.trim()==""|| password.trim()=="") {
           seterror("enter valid email password") 
           return;
        }
        
        let x= await axios.get("http://localhost:3000/users")
        let y= await x.data
   
      let tryuser= y.find(
            (user)=>{
              return  user.email==username && user.password==password
            })
        
     if (tryuser) {
        alert("successfull")
        navigate("/app")
     }else{
        seterror("Invalid username and password")
     }
    }
    return <>
    <h1 className="p-7 text-center text-3xl font-bold m-2">Login Note App</h1>
    <div className="border-2 w-2/3 m-auto text-center rounded-2xl">

    <input type="text" placeholder="Enter your Username" value={username} onChange={(e)=>setusername(e.target.value)}className="border w-2/3 m-5 p-2 rounded-xl"/><br/>
    <input type="text" placeholder="Enter your password" value={password} onChange={(e)=>setpassword(e.target.value)}className="border w-2/3 mb-2 p-2 rounded-xl"/><br/>
    <p className="text-red-600 text-center">{error}</p><br/>
    <button onClick={uservalidate}className="border w-1/3 mb-5 p-1 rounded">Login</button>
    </div>
   </>
}
