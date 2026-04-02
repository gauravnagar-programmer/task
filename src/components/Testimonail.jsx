
const Testimonail = () => {

  const dots = () =>{
    return(
      <div>
        <span className="w-30 h-30 rounded-full bg-black"></span>
      </div>
    )
  }
  
  return (
    <div className="flex flex-col px-20 mb-10  ">
        <div className="text-center ">
          <p className="text-sm">TESTIMONAILS</p>
          <p className="text-2xl tracking-widest">WHAT DOES OUR CUSTOMERS SAY?</p>
        </div>

        <div className="flex items-center w-full mt-10 ">
          <div className="flex items-center  w-full px-30 gap-5 ">

            <div className="bg-gray-100 flex items-center flex-col rounded-lg px-10 py-5 space-y-4 ">

            <img src="/testimonialImg.png" className="w-15 h-15 rounded-full shadow" alt="" />
            <p>Rohit Gupta</p>
            <p className="text-black/50">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Est aliquid sequi iste aspernatur debitis at architecto atque ipsum deserunt illo?</p>
            </div>

            <div className="bg-gray-100 flex items-center flex-col rounded-lg px-10 py-5 space-y-4 ">

            <img src="/testimonialImg2.png" className="w-15 h-15 rounded-full shadow" alt="" />
            <p>Aryan Sharma</p>
            <p  className="text-black/50">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Est aliquid sequi iste aspernatur debitis at architecto atque ipsum deserunt illo?</p>
            </div>
            <div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Testimonail