import axios from "axios"
import { useEffect,useState } from "react"
import Notecard from "./notecard"
import { useNavigate } from "react-router-dom"

export default function Display() {

    let [notes,setnotes]=useState([])
    let [error,seterror]=useState("")

    let navigate=useNavigate()

    async function getting() {

        let fromdb=await axios.get("http://localhost:3000/notes")
        if (fromdb.data.length===0) {
            seterror("You haven't created any notes yet")
            setnotes([])
            return
        }
        seterror("")
        setnotes(fromdb.data)
    }

    useEffect(()=>{
        getting()
    },[])

    async function deletting(id) {
        await axios.delete(`http://localhost:3000/notes/${id}`)
        getting()
    }

    async function edit(id) {
        navigate("/app")
        await axios.put(`http://localhost:3000/notes/${id},`)

    }

    return <>
        <p className='text-red-600 text-center mt-10'>{error}</p>
    {notes.map((note)=>{
        return <Notecard key={note.id} id={note.id} title={note.title} content={note.content} date={note.date} dele={deletting} edit={edit} />
    })}

            </>
}

