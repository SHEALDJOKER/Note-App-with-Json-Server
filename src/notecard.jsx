export default function Notecard(props) {
    return  <div key={props.id} className="border-t-6 border-b-6 border-gray-500 w-2/4 m-auto p-2 mb-5 rounded border-l-2 border-r-2">

                <h1>{props.title}</h1>
                <h3 className="w-3/4">{props.content}</h3>
                <h5 className="text-right">{props.date}</h5>
                <div className="flex justify-around">
                    <button onClick={()=>props.edit(props.id)} className="border-2 rounded w-20">EDIT</button>
                    <button onClick={()=>props.dele(props.id)} className="border-2 rounded w-20">DELETE</button>
                </div>

            </div>
}