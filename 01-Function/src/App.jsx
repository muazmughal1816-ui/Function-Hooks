import React from 'react'

const App = () => {


  return (
    <div>
      <input onChange={(elem)=>{
        console.log(elem.target.value);
        
      }} type="text" placeholder='Type Here' />
    </div>
  )
}

export default App