import React, { useState } from 'react'

const Third = () => {
    const[add,setAdd]=useState("");
  return (
    <div>
        <h1>{add}</h1>
        <button type='button' onClick={()=>setAdd(add+1)}>Add</button>
       <button type='button' onClick={()=>setAdd(add-1)}> minus</button>
    </div>
  )
}

export default Third