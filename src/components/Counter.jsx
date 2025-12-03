import React from 'react'

import { useState } from 'react'

const Counter = () => {

const [count,setCount]=useState(0)



const increment=()=>setCount(count+1)
const decrement=()=>setCount(count-1)



  return (
  <>

    <div className='header'>
        <h1>Now Start the Count!</h1>

    </div>
    <div className='container'>
        <h1 className='number'>{count} </h1>
    </div>

    <div className="btns-container">
        <button  onClick={increment}className="increment">+</button>
        <button  onClick={decrement}className='increment'>-</button>
    </div>
    </>
  )
}

export default Counter