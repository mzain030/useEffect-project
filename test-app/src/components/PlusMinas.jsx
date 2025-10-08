import React from 'react'
import { useState,useEffect } from 'react';
const PlusMinas = () => {
    // const [count,setCount]=useState(0);
    const [count, setCount] = useState(0);
  const [calculation, setCalculation] = useState(0);
    const increment=()=>{
        setCount((count)=>count+1)
    };
    const decrement=()=>{
        setCount((count)=>count-1);
    }
    useEffect(() => {
        setCalculation(() => count * 2);
      }, [count]); 
  return (
    <div>
        {/* <h1>{count}</h1> */}
        {/* <button type='button' onClick={()=>setCount("Blue")}>+</button> */}
        {/* <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button> */}

        <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <p>Calculation: {calculation}</p>
    </div>
  )
}

export default PlusMinas;