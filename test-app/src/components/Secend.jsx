import React, { useEffect, useState } from 'react'

const Secend = () => {
    const[count,setCount]=useState(0);
    const[sub,setSub]=useState(0); 
  return (
    <div>
        <h1>{count}</h1>
     <button type='button' onClick={()=>setCount(count+3)} > click me</button>
      {/* <h1>{sub}</h1> */}
    </div>
  )
}

export default Secend;