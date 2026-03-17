import React, { useState } from 'react'

const App = () => {
 
   const[value, setvalue]= useState('')
 
   const handleCheck= (e)=>{
     e.preventDefault()

   }
 
 
 
 
 
  return (
    <>
   
    <div  className='relative'>
    <input className='bg-gray-400 w-[20px]'type='password'placeholder='password'/>
    <button onChange={(e)=>setvalue(e.target.value)}className='absolute left-2'>Go</button>




    </div>
    
    </>
  )
}

export default App