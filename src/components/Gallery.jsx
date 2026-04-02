import { Children } from "react"

const Gallery = () => {
  const Dots = ({className}) =>{
    return (
      <div className={`${className} h-2 w-2 rounded-full`}>

      </div>
    )
  }
  return (
    <div className="bg-white px-20 py-10 mb-10">
        <p className="text-2xl line-clamp-2">GALLERY</p>
        <div className="flex items-center w-full mt-10 h-96 gap-2 ">
          <div className="flex-1 h-full">

          <img className="h-full w-full" src="/galaryImg1.png" alt="" />
          </div>
          <div className="flex-1 h-full">

          <img src="/galaryImg2.png" className="h-full w-full" alt="" />
          </div>

        </div>
        <div className="flex items-center gap-2 justify-center mt-4">

      <Dots className={'bg-black/40'}/>
      <Dots className={'bg-black/40'}/>
      <Dots className={'bg-black'}/>
      <Dots className={'bg-black/40'}/>
      <Dots className={'bg-black/40'}/>
        </div>
    </div>
  )
}

export default Gallery