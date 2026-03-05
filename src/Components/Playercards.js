import React from 'react'

function Playercards({el}) {
  return (
    <div className='card'>
      <img src={el.Img}/> 
      <h3>{el.Name}</h3>
      <h3>{el.Team}</h3>
      <h4>{el.Age}</h4>
     <h4>{el.Nationality}</h4> 
    </div>
  )
}

export default Playercards
