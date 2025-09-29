import React, { useState } from 'react';
import axios from 'axios';
const API = () => {
    const[input,setInput]=useState("");
    const[update,setUpdate]=useState([]);
    const [edit,setEdit]=useState(null);
    
    const handleclick=()=>{
 axios.get("https://jsonplaceholder.typicode.com/users").then((result)=>{
    console.log(result);
    
 }).catch((err)=>{
    console.log(err.message);
})}
const Remove=(value)=>{
        setUpdate(update.filter((item)=>item!==value))
    }
  return (<>

    <div>

      <button onClick={handleclick}>GET</button>
      
    </div>
    <div>
      <ol>
        {
          update.map((value,index)=>{
           
            <li key={index}>{value.name}{   value.email}
               <input type="text" defaultValue={value.name} 
               onChange={(e)=>value.name=e.target.value}></input>
             
            <button onClick={()=>Remove(value)}>Remove</button><li>
          })
        }
      </ol>
    </div> </>
  )
}

export default API
