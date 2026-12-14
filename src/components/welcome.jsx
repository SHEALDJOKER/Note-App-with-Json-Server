import { useNavigate } from "react-router-dom"

export default function Welcome() {

    let navigate=useNavigate()

    function tologinpage() {
        navigate("/login")
    }

    return<>
    <div className="flex flex-col justify-around h-screen">
    <h1 className="text-center text-5xl font-bold">Welcome User..!</h1>


        <div className="p-3 flex justify-around">
            <button onClick={tologinpage} className="border-3 rounded-xl w-40 text-xl font-bold p-1">login</button>
            <button onClick={()=>navigate("/register")} className="border-3 rounded-xl w-40 text-xl font-bold p-1">Register</button>

        </div>
    
        <div className="border rounded m-5 text-center">
            <p>You Want To Access Or Create Note first You Want To Login OR Sign Up </p>
            <h2>If You Have Account In This Application You Dont Want Sign UP You Can Login With That Username and Password</h2> 
        </div>
    </div>

    
   
    </>
}