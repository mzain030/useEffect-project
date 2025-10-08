import React from 'react'
import { useState } from 'react'
const TryUseState = () => {
    const [person,setPerson]=useState({
        fname:"Zain",
        lname:"Naseer",
        address:"Pattoki",
        age:45
    })
  return (
    <div>
<h1>Person Detail</h1>
<h2>My Name is {person.fname} My Father name is {person.fname}.HomeTown {person.address}.{person.age}</h2>
    </div>
  )
}

export default TryUseState