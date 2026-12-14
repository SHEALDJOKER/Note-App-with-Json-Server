import {Routes,Route} from 'react-router-dom';

import Welcome from './components/welcome';
import Login from './components/login';
import Register from './components/register';
import Layout from './homepage';
import Display from './Display'
import Contact from './contact'
import Create from './Create';


export default function App() {
    return(
        <>
    <div>
        
    <Routes>

   
    <Route path="/" element={<Welcome/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/login" element={<Login/>} />

    <Route path='/app' element={<Layout/>}>
        <Route index element={<Create/>}/>
        <Route path='notes' element={<Display/>}/>
        <Route path='contact' element={<Contact/>}/>
    </Route>
           
    </Routes>
     </div>
    </>
    )
}