import FAQQuestions from "./FAQQuestions"
import { Plus } from 'lucide-react';
import { Minus } from 'lucide-react';

const FAQ = () => {
  return (
    <div className="px-20 mb-10 py-5  ">
    <p className="text-2xl line-clamp-2">FAQs</p>
      <div className="flex flex-col gap-3 mt-10 ">
      <FAQQuestions question="What is the property rate in greater Noida?" questionNum="Q1" icon={<Plus size={18} />} />
      <FAQQuestions question="What is the property rate in greater Noida?" questionNum="Q2" answer="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."  icon={<Minus size={18}/>}/>
      <FAQQuestions question="What is the property rate in greater Noida?" questionNum="Q3"   icon={<Plus size={18} />} />
      <FAQQuestions question="What is the property rate in greater Noida?" questionNum="Q4" icon={<Plus size={18} />} />
      </div>
    </div>
  )
}

export default FAQ