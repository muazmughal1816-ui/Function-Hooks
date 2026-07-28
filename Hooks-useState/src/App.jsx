// import { useState } from "react"




// const App = () => {

//   const [number, setnumber] = useState(23)
//   const [username, setusername] = useState('Akbar')

//   function change(){
//     setnumber(0  )
//     setusername('Muaz')
//   }
    
  

//   return (
//     <div>
//       <h2 >Ali got {number} Marks <br /> Father name is {username}</h2>
//       <button onClick={change}>Click</button>
//     </div>
//   )
// }

// export default App




import React, { useState } from 'react'



const App = () => {

  const [num, setnum] = useState(0)
  
  const [name, setname] = useState(2)

    function inc(){
      setnum(num+1)
    }
    function dec(){
      setnum(num-1)
    }
  
    function by(){
      setnum(num+5)
    }
      
    
    
  return (
    <div>
     <h2>{num}</h2>
     <button onClick={inc}>Increase</button>
     <button onClick={dec}>Decrease</button>
     <button onClick={by}>Increase by 5</button>
     <div>
      <h2>{name}</h2>
      <button onClick={()=>{
        setname(name*2)
      }}>Multiply by 2</button>
      <button onClick={()=>{
        setname(name/2)
      }}>Divide by 2</button>
     </div>
    </div>

  )
}

export default App