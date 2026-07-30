import React from 'react'

 const Fruits = () => {
    let Fruits = ["Apple","Banana","Grapes","Kiwi","Orange"]
  return (
  
  <div>
{Fruits.map((fruit,index) =>(
  <div key={index}>
    <h1 className='text-center'></h1></div>
))}
    </div>
  )}

export default Fruits


// const Fruits = () =>{
//   let name = "Nav";
//   let lastname = "Baliyan"
//   return(
//     <>
//     <div className="text-center">
//     <h1>I am a Soldier</h1>
//     <h1>We are the Soldires of Gorkha Battlion</h1>
     
//     <h2 className="border-2  m-3 p-2 bg-amber-200">{name} : {lastname}</h2>
//     </div>
     
//     </>
//   )
// }
// {/*<> </> fragment we can wrap up multiple html element our reac js project */}

// export default Fruits
