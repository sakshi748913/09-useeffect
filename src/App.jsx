import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const App = () => {
  const [num, setNum] = useState(0)
  const [num2, setNum2] = useState(100)
  useEffect(function(){

    console.log('useeffect')

  }),[num]
  
  return (
    <div >
<h1>value of num is {num}</h1>
<h1>value of num2 is {num2}</h1>
      <button onMouseEnter={()=>{
      setNum(num+1)
      
    }} onMouseLeave={()=>{
      setNum2(num2+10)
    }}>click</button>
    </div>
  )
}

export default App