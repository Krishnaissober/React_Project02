import Rightcard from './rightcard'
const Rightcontent = (props) => {
  console.log(props)
  return (
    <div id="card" className='h-full p-6 w-2/3 flex flex-nowrap gap-10 overflow-x-auto '>
    {props.user.map(function(elem,index){
      return <Rightcard key={index} img={elem.img} tag={elem.tag}/>
    })}
    </div>
  )
}

export default Rightcontent
