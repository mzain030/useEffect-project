import Aos from 'aos'
import React, { useEffect } from 'react'
import "aos/dist/aos.css"
const First = () => {
    useEffect( ()=>{
        Aos.init()
    },[])
  return (
    <div>
        <div data-aos="fade-up"
        
        >
            <h1>First Slide</h1>
        </div>

    </div>
  )
}

export default First