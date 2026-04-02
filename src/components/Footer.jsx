import { Phone } from 'lucide-react';
import { Mail } from 'lucide-react';


const Footer = () => {
  return (
   
   <footer className="px-20 py-16">
  <div className="grid grid-cols-3 gap-16 items-center">

    <div className="flex flex-col gap-6 max-w-md ">
      <h2 className="text-2xl uppercase tracking-widest font-medium leading-loose">
        We Have High Standards For Emails Too.
      </h2>

      <div className="flex items-center gap-3">
        <Phone
          size={18}
          className="text-white bg-black/70 h-10 w-10 p-3 rounded-full"
        />
        <p className="text-gray-600">+1 (123) 456-7890</p>
      </div>

      <div className="flex items-center gap-3">
        <Mail
          size={18}
          className="text-white bg-black/70 h-10 w-10 p-3 rounded-full"
        />
        <p className="text-gray-600">info@sanskarrealty.co.in</p>
      </div>
    </div>

    {/* Email Subscribe */}
    <div className="flex flex-col gap-4">
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full px-4 py-3 border border-gray-300  focus:outline-none focus:border-black"
      />

      <button className="w-full py-3 bg-black text-white  cursor-pointer  transition">
        Submit
      </button>
    </div>

    <div className="flex justify-end">
      <img
        src="/footerImg.png"
        className="w-72 object-contain"
        alt="footer"
      />
    </div>

  </div>

       <div className="grid grid-cols-5 gap-12 px-20 py-16 text-sm text-gray-600">

  <div className="flex flex-col gap-4 max-w-xs">
    <h2 className="font-semibold text-xl text-black">About Sanskar</h2>

    <p className="leading-relaxed">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua.
    </p>

    <p className="uppercase tracking-wider text-xs font-medium text-black mt-2">
      Follow Us On
    </p>

    <div className="flex gap-3">
      {/* social icons */}
      <div className="w-8 h-8 bg-black rounded-full"></div>
      <div className="w-8 h-8 bg-black rounded-full"></div>
      <div className="w-8 h-8 bg-black rounded-full"></div>
    </div>
  </div>

  {/* Work With Us */}
  <div className="flex flex-col gap-3">
    <h2 className="font-semibold text-black">Work With Us</h2>
    <p className=" cursor-pointer">Enquire Now</p>
    <p className="cursor-pointer">Schedule a Site Visit</p>
  </div>

  {/* Profile */}
  <div className="flex flex-col gap-3">
    <h2 className="font-semibold text-black">Our Profile</h2>
    <p className=" cursor-pointer">Our Story</p>
    <p className=" cursor-pointer">Mission & Vision</p>
    <p className=" cursor-pointer">Leadership</p>
    <p className=" cursor-pointer">Awards & Certifications</p>
  </div>

  {/* Quick Links */}
  <div className="flex flex-col gap-3">
    <h2 className="font-semibold text-black">Quick Links</h2>
    <p className=" cursor-pointer">News</p>
    <p className=" cursor-pointer">Blogs</p>
    <p className=" cursor-pointer">Press Center</p>
    <p className=" cursor-pointer">Events</p>
    <p className=" cursor-pointer">Join Us</p>
    <p className=" cursor-pointer">Contact Us</p>
  </div>

  {/* NRI */}
  <div className="flex flex-col gap-3">
    <h2 className="font-semibold text-black">NRI Corner</h2>
    <p className=" cursor-pointer">NRI</p>
  </div>

</div>


<div className='border-t border-gray-700 mt-4 py-3 text-center text-sm text-gray-600'>
      <p>© 2026 Sanskar Developers. All rights reserved. digital media planned by Ritz Media World</p>
</div>
    </footer>
  )
}

export default Footer