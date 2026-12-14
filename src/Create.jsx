import { useEffect, useState } from 'react'
import axios from "axios"


export default function Create() {

  

  
  let [title,settitle]=useState("")
  let [content,setcontent]=useState("")
  let [id,setid]=useState(0)
  

  let [error,seterror]=useState("")

useEffect(()=>{
  seterror("")
},[title,content])

async function create() {
  if (title.trim()==="" || content.trim()==="") {
    seterror("Empty datas Can't Save")
    return ;
  }
  
  setid(id+1)

  let newNote={
      id:id,
      title:title,
      content:content,
      date:new Date().toISOString().split("T")[0],
    }

    await axios.post("http://localhost:3000/notes",newNote)
    settitle("")
    setcontent("")
     alert("Succesfully Added YOur Note, You Can Check Your Note In Your MY NOTES page")
}

  return (
    <>
    <div className='border-t-5 border-b-5 border-gray-500  rounded-xl  p-2 m-auto flex flex-col items-center gap-3 w-2/4 border'>
      <input type="text" value={title} placeholder="Enter Title"
       onChange={(e)=>settitle(e.target.value)} className='border-2 w-3/4 rounded-xl px-2'/>

      <textarea type="text" value={content} placeholder="Enter Contents" 
      onChange={(e)=>setcontent(e.target.value)}rows={4}
      className='border-2 flex items-start pt-1 px-2 w-3/4 rounded-xl'/>
      <button onClick={create} className='border-2 w-2/4 rounded-xl '>SAVE</button>
      <h2 className='text-red-600'>{error}</h2>
    
    </div>   
    </>
  )
}


