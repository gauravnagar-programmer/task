import { MoveUpRight } from 'lucide-react';

const InfoBox = ({className}) => {
  return (
    <div className={`mx-20 bg-[#F9F9F9B2]  py-10 flex items-center border-gray-400 ${className}`}>
      <div className='flex flex-col gap-1 items-start '>
        <p className='text-xl font-semibold'>16</p>
        <p className='w-20 '>Jan / 26</p>
      </div>
      <p className='px-20 text-gray-500'>At Sanskar, we are dedicated to helping individuals, families, and investors navigate the real estate market with confidence. With a deep understanding of local trends and a commitment to personalized service, we turn property goals into successful outcomes.</p>

      <div className='pr-10'>
          <MoveUpRight className='border-2 rounded-full h-9 text-[#6d6d6d] p-2 w-9' size={18}/>
      </div>
    </div>
  )
}

export default InfoBox