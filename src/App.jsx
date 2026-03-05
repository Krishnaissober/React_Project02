import React from 'react'
import Section_1 from './components/section_1/Section_1'
import Section_2 from './section_2/Section_2'

const App = () => {
  const user = [
    {
    img : "https://i.pinimg.com/736x/18/df/32/18df32ad406694eb1fb0c2f83b347199.jpg",
    intro : "",
    
    tag : "Satisfied"
  },
   {
    img : "https://i.pinimg.com/736x/ea/f3/bc/eaf3bcbdc4b61bd9f5f1f8f1c7059336.jpg",
    intro : "",
    tag : "Underserved"
  },
   {
    img : "//i.pinimg.com/1200x/46/90/84/4690849716975892bb1144c0e5a79f02.jpg",
    intro : "",
    tag : "Underbanked"
  }]
  return (
    <div>
      <Section_1 user={user} />
      <Section_2 />
    </div>
  )
}

export default App
