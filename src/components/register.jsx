import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export default function Register() {
    let [name,setname]=useState("")
    let [phone,setphone]=useState("")
    let [email,setemail]=useState("")
    let [password,setpassword]=useState("")
    let [age,setage]=useState("")

    let {error,seterror}=useState("")

    let navigate=useNavigate()
    
    async function posting() {
        if (name.trim()==""||phone.trim()==""||email.trim()==""||password.trim()==""||age.trim()=="") {
            seterror("Necceseery To Fullfill This Details To Register User")
            return
        }
        let newuser={
            name:name,
            phone:phone,
            age:age,
            email:email,
            password:password
        }
        await axios.post("http://localhost:3000/users",newuser)
         navigate("/app")
    }
    
  
    return (
        <>
        <h1 className="p-7 text-center text-3xl font-bold m-2">Register Username </h1>
        <div className="border-2 w-2/3 m-auto text-center rounded-2xl">

        <input type="text" placeholder="Enter Your Name " value={name} onChange={(e)=>setname(e.target.value)}className="border w-2/3 m-5 p-2 rounded-xl"/><br/>
        <input type="text" placeholder="Enter Your Phone_Number " value={phone} onChange={(e)=>setphone(e.target.value)}className="border w-2/3 mb-5 p-2 rounded-xl"/><br/>
        <input type="text" placeholder="Enter Your Age " value={age} onChange={(e)=>setage(e.target.value)}className="border w-2/3 mb-5 p-2 rounded-xl"/><br/>
        <input type="text" placeholder="Enter Your Email Address " value={email} onChange={(e)=>setemail(e.target.value)}className="border w-2/3 mb-5 p-2 rounded-xl"/><br/>
        <input type="text" placeholder="Enter Your  Password" value={password} onChange={(e)=>setpassword(e.target.value)}className="border w-2/3 mb-5 p-2 rounded-xl"/><br/>
        <p>{error}</p>
        <button onClick={posting}className="border w-1/3 mb-5 p-1 rounded">Sign Up</button>
        </div>
        </>
    )
}