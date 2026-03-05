import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {
  return (
    <div className='pb-20 pt-6 flex gap-10 items-center justify-between h-[90vh] px-18'>
      <Leftcontent />
      <Rightcontent user = {props.user} />
    </div>
  )
}

export default Page1content
