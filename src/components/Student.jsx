import React from 'react'

export const Student = () => {
  let student = [

{
   name :"Sonali",
        age:20,
        address:"Karnal",
        mobile:123456008,
        gender:"Female"

        },
        {
        name :" Nav",
        age:21,
        address:"Karnal",
        mobile:12345678,
        gender:"Male"

        },
    {
        name:"Vasu",
        age:20,
        address:"Panipat",
        mobile:12345634,
        gender:"Male"

    },
     {   name:"Som",
        age:20,
        address:"Panipat",
        mobile:123453458,
        gender:"Male"
     },
  {   name:"Tushar",
        age:21,
        address:"Safidon",
        mobile:124445678,
        gender:"Male"
  }

  ]
  return (
  <div>

   {student.map((student,index)=>(
      <div key={index} className='  bg-amber-400 p-2 m-2 border-2 text-center text-white'>
         <h2>Name:{student.name}</h2> 
          <h2>Age:{student.age}</h2> 
           <h2> Address:{student.address}</h2> 
            <h2>Mobile:{student.mobile}</h2> 
             <h2>Gender:{student.gender}</h2> 
             
             </div>
   ))}
   
    </div>
 )
 }

 export default Student
