import { Menu } from 'lucide-react';


const Header = () => {
  return (
   <header className="w-full h-140 relative">
  <div className="w-full h-140 relative">

  <img
    src="/coverPage.png"
    className="w-full h-full object-cover"
    alt=""
  />

  <div className="absolute inset-0 bg-black/60"></div>

  <div className="px-20 py-5 absolute top-0 w-full flex items-center justify-between text-white">
    <div className="w-40">
      <img src="/logoImg.png" alt="" />
    </div>

    <div className="flex items-center gap-6">
      <p>Our Story</p>
      <p>Projects</p>
      <Menu size={20} />
    </div>
  </div>

</div>

  {/* Center Text */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-white text-center gap-4">
    <p>Media</p>
    <p className="uppercase tracking-wide text-3xl">
      Turning Spaces into Stories
    </p>
  </div>
</header>
  )
}

export default Header