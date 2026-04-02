import { MoveUpRight } from 'lucide-react';

const MidSnap = () => {
  return (
    <div className='flex items-center justify-between px-20 py-5 border-b mb-10 '>
        <div className='flex flex-col space-y-2'>
          <p>Latest News</p>
          <p className='text-2xl'>PRESS RELEASES</p>
        </div>

        <div className='flex items-center gap-2 text-[#F5AC00] text-sm'>
          <p>Know More</p>
          <MoveUpRight className='' size={18}/>
        </div>
    </div>
  )
}

export default MidSnap