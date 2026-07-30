import React from 'react'

export const Greet = (props) => {
  return (
    <div>
        <h1 className='text-2x1 m-3 p-2 text-center bg-amber-950 text-white'>Good Morning {props.name}</h1>
    </div>
  )
}
export default Greet 
