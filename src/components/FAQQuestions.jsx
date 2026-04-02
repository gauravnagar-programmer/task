import { Plus } from 'lucide-react';
import { Minus } from 'lucide-react';




const FAQQuestions = ({question, questionNum,answer,icon}) => {
  
  return (
    <div className="w-full rounded-md px-3 py-2 bg-[##FAFAFA] mt-2">
        <div className="flex items-center justify-between ">
          <div className='flex items-center text-semibold  gap-2'>
          <p className='text-semibold'>{questionNum}.</p>
          <p>{question}</p>
          </div>
          <div>
          {icon}
          </div>
        </div>
        <div className='pl-10 pr-5 mt-2 text-sm text-gray-500'>
          {answer}
        </div>
    </div>
  )
}

export default FAQQuestions