
import React,{useState} from 'react'

export const Form = () => {
    const [name,setName] = useState("");
    const [mail,setEmail] = useState("");
    const [address,setAddress] = useState("")
    
  return (

    <div className='w-250 m-10 bg-gray-400 text-center'>
        <h1>Welcome to our form</h1>
        <hr className='m-5'/>
        
        <label>Enter Name</label>
        <input type="text" 
        value={name}
        placeholder ='Enter name'
        className='bg-yellow-200 ml-4 m-2 rounded-sm p-2'
        onChange={(e)=> setName(e.target.value)}
        />
        <p className='text-left p-5 text-2x1 bg-amber-300'>{name}</p>

       
        <label>Enter Email</label>
        <input type="text" 
        value={mail}
        placeholder ='Enter name..'
        className='bg-yellow-200 ml-4 m-2 rounded-sm p-2'
        onChange={(e)=> setEmail(e.target.value)}
        />
        <p className='text-left p-5 text-2x1 bg-amber-300'>{mail}</p>


       <label>Enter Address</label>
        <input type="text" 
        value={address}
        placeholder ='Enter address..'
        className='bg-yellow-200 ml-4 m-2 rounded-sm p-2'
        onChange={(e)=> setAddress(e.target.value)}
        />
        <p className='text-left p-5 text-2x1 bg-amber-300'>{address}</p>




    </div>
  )
}
export default Form 