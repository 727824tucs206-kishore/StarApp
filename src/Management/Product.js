import React, { useState } from 'react'

const Product = () => {
    const [data,setData]=useState("");
    const [data1,setData1]=useState([]);
    const [edit,setEdit]=useState(null);

    const handlesubmit =(e)=>{
        e.preventDefault();
        // if(data != "")
        //     setData1([...data1,data]);
        //     setData("");
        if(edit!==null){
            setData1(data1.map((item)=>(item===edit?data:item)));
            setEdit(null)
        }
        else{
            setData1([...data1,data]);
        }
        setData("");
    }
    const Remove=(value)=>{
        setData1(data1.filter((item)=>item!==value))
    }
    const Update=(value)=>{
        setData(value);
        setEdit(value);

    }
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <input type='text' placeholder ='Enter the value' onChange={(e)=>setData(e.target.value)} value={data}/>
        <button type='submit'>Add</button>
      </form>
      <ol>
        {
            data1.map((value,index)=>(
                <li key={index}>{value}
                <button onClick={()=>Remove(value)}>Remove</button>
                <button onClick ={()=>Update(value)}>Update</button>
                    </li>
                
            ))
        }
      </ol>
    </div>
  )
}

export default Product