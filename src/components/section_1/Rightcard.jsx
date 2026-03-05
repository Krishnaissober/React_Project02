import React from 'react'

import CardContent from './CardContent'
const RightCard = (props) => {
  return (
  
    
    <div  className=' h-full relative shrink-0 overflow-hidden w-80 rounded-3xl'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
     <CardContent tag ={props.tag}/>
     
    </div>
  )
}

export default RightCard
