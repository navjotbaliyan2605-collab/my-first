import React from 'react'

export const People = ({name,age,mobile,gender}) => {
  return (
    <div className='border-2 text-3x1 text-center bg-red-900 text-white rounded-md m-2 p-4'>
        <h1>Name:{name}</h1>
        <h2>Age:{age}</h2>
        <h3>Mobile:{mobile}</h3>
        <h4>Gender:{gender}</h4>

    </div>
  )
}

export default People

  