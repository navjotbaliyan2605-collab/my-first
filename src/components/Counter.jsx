import React,{useState} from 'react'

export const Counter = () => {
//     const count = 0;
//     const increment = ()=>{
  //         count +=1
//         console.log("Called increment function",count)
// }

const [count,setCount] = useState(0)
const[show,setShow] =useState(false)
const[showText,setTextshow] =useState(true)

  return (
    <div>
        <h4 className='text-center border-red-900'>I am counter Application</h4>
        {/* <h1>{count}</h1>? */}
        <h2 className='text-center bg-amber-800 text-4x1'>{count}</h2>
  <button onClick={()=>setCount(count+1)} className='bg-green-700 m-3 border-2 rounded-2x1 text-4x1 text-center p-3'>Increament</button>
  <button onClick={()=>setCount(count-1)} className='bg-red-700 m-3 border-2 rounded-2x1 text-4x1 text-center p-3'>Decreament</button>


  <button onClick={()=>setCount(count+2)} className='bg-green-700 m-3 border-2 rounded-2x1 text-4x1 text-center p-3'>Increament by 2</button>
  <button onClick={()=>setCount(0)} className='bg-blue-700 m-3 border-2 rounded-2x1 text-4x1 text-center p-3'>Reset</button>
  
  <h1 className='bg-amber-950 p-4 text-3xl text-white'>{show ? "ON" :"OFF"}</h1>
  <button className='p-3 bg-amber-500 m-3 border-2 rounded-md' onClick={()=> setShow(!show)}>Toggle</button>
    
    {showText && <h1 className='text-counter p-5 m-4 bg-amber-800 text-3xl text-white'>Welcome to React Js Web Development</h1> }
    </div>
  
  )
}
export default Counter


