
const Events = () => {
  return (
   <div className=" py-16 mb-10 overflow-hidden relative">

  <p className="text-2xl px-20   tracking-wider">
    OUR EVENTS
  </p>

  <div className="mt-12 flex items-center justify-center gap-8 px-10">

    <div className="w-60 absolute  -left-20 ">
      <img
        src="/eventImg1.png"
        className="w-full   shadow-lg"
        alt=""
      />
    </div>

    <div className="w-96">
      <img
        src="/eventImg2.png"
        className="w-full  shadow-xl"
        alt=""
      />
    </div>

    <div className="w-60 ml-20 ">
      <img
        src="/eventImg3.png"
        className="w-full  shadow-lg"
        alt=""
      />
    </div>

    <div className="w-60 absolute -right-20 ">
      <img
        src="/eventImg4.png"
        className="w-full  shadow-lg"
        alt=""
      />
    </div>

  </div>

</div>
  )
}

export default Events