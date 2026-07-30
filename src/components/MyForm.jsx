import React, { useState } from 'react'

export const MyForm = () => {
    const[name,setName] = useState("");
    const[age,setAge]= useState("");
    const [email,setEmail]=useState("");
    const[password,setPassword] = useState("")

    const[showName,setShowName] = useState("");
    const[showAge,setShowAge]= useState("");
    const [showEmail,setShowEmail]=useState("");
    const[showPassword,setShowPassword] = useState("")


    const handleForm = (e) => {
        e.preventDefault();
        setShowName(name)
        setShowAge(age)
         setShowEmail(email)
         setShowPassword(password)
         setAge("")
         setEmail("")
         setName("")
         setPassword("")
    }


  return (
    <div>
        <h1 className='text-center m-5 f p-3 bg-red-300'>Welcome to my Form </h1>
        <form className='w-300 m-5 bg-amber-300 p-5'>


        <div className='m-3'>
        <label Enter Name></label>
        <input type="text"
        placeholder='Enter name..'
        value={name}
        className='bg-gray-500 ml-3 p-3 rounded-md'
        onChange={(e)=>setName(e.target.value)}
        />
        </div>

        <div className='m-3'>
       <label Enter Age></label>
        <input type="text"
        placeholder='Enter age..'
        value={age}
        className='bg-gray-500 ml-3 p-3 rounded-md'
        onChange={(e)=>setAge(e.target.value)}
        />
        </div>

        <div className='m-3'>
        <label Enter Email></label>
        <input type="text"
        placeholder='Enter Email..'
        value={email}
        className='bg-gray-500 ml-3 p-3 rounded-md'
        onChange={(e)=>setEmail(e.target.value)}
        />
        </div>




       <div className='m-3'>
        <label Enter Password></label>
        <input type="password"
        placeholder='Enter password..'
        value={password}
        className='bg-gray-500 ml-3 p-3 rounded-md'
        onChange={(e)=>setPassword(e.target.value)}
        />
        </div>
        
        
        
        
        <button
            className='w-40 bg-green-400 p-4 m-3 rounded-md '
            onClick={handleForm}>
       Submit Form </button>
       </form>


        <div className='bg-purple-300 m-3 text-center p-5'>
            <h1>Show Your Data Here</h1>
            {showName && <p className='text-left m-2 p-3 '> Name : {showName}</p>}
            {showAge && <p className='text-left m-2 p-3 '> Age : {showAge}</p>}
            {showEmail && <p className='text-left m-2 p-3 '> Email : {showEmail}</p>}
            {showPassword && <p className='text-left m-2 p-3 '> Password : {showPassword}</p>}
        </div>

        
    </div>
  )
}
export default MyForm