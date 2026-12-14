import { useReducer } from "react"

 let initial=0

 function reducer(state,action) {
    if (action==="INCREASE") {
        return state +1
    }
    if (action==="DECREASE") {
        return state -1
    }
    if (action==="RESET") {
        return 0
    }
    return state
 }
 export default function Reduce() {
    let [count,dispath]=useReducer(reducer,initial)

    return <>
    <h1>{count}</h1>
    <button onClick={()=>dispath({type:"INCREASE"})}>increase</button>
    <button onClick={()=>dispath({type:"DECREASE"})}>decrease</button>
    <button onClick={()=>dispath({type:"RESET"})}>reset</button>
    </>
 }