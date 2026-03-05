import React from 'react'
import Playercards from './Playercards'

function Playerliste({players}) {
  return (
    <div className='parent'>
      {players.map((el)=><Playercards el={el}/>)}
    </div>
  )
}

export default Playerliste
