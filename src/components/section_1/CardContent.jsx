import { ArrowRight } from 'lucide-react'
const CardContent = (props) => {
  return (
   
      <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between '>
        <h2 className='bg-white text-xl font-semibold rounded-full h-10 w-10 flex justify-center items-center'>1</h2>
        <div>
          <p className='text-lg leading-relaxed text-white mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis maiores, eligendi adipisci id cumque illum?</p>
          <div className='flex justify-between'>
            <button className='bg-[#6e0909bb] text-white font-semibold px-8 py-3 rounded-full  '>{props.tag}</button>
            <button className='bg-[#6e0909bb] text-white font-semibold px-4 py-3 rounded-full'><ArrowRight size={16} strokeWidth={1.75} /></button>
          </div>
        </div>
      </div>
  
  )
}

export default CardContent
