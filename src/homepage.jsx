import {Link, Outlet  } from "react-router-dom";
export default function Layout() {
    return <>
        <nav className="flex justify-around">
            <Link to="/app">Home</Link>
            <Link to="/app/notes">My-Notes</Link>
            <Link to="/app/contact">Contact</Link>
        </nav>
        <main>
            <Outlet/>
        </main>
        
    
    </>
}