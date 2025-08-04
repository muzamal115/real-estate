
import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
  const[showMobileMenu,setShowMobileMenu]=useState(false)
  useEffect(()=>{
if(showMobileMenu)
{
  document.body.style.overflow='hidden'
}
else{
  document.body.style.overflow='auto'
}
return ()=>{
  document.body.style.overflow='auto'
}
  },[showMobileMenu])
  return (
    
    <div className="absolute top-0 left-0 w-full z-10 ">
        <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-15 lg:px-32 bg-transparent">
            <img src={assets.logo} alt="" />
            <ul className='hidden md:flex gap-7 text-white'>
                <li className=' cursor-pointer hover:text-gray-400'><a href="#Header">Home</a></li>
                <li className=' cursor-pointer hover:text-gray-400'><a href="#About">About</a></li>
                <li className=' cursor-pointer hover:text-gray-400'><a href="#Projects">Projects</a></li>
                <li className=' cursor-pointer hover:text-gray-400'><a href="#Testimonails">Testimonails</a></li>
            </ul>
            <button className='hidden md:block bg-white px-8 py-2 rounded-full cursor-pointer'>Sign Up</button>
            <img src={assets.menu_icon} onClick={()=>setShowMobileMenu(true)} alt='' className='md:hidden w-7 cursor-pointer' />
        </div>

      {/* ------------------Mobile Menu------------------------- */}
      <div className={` ${showMobileMenu?'fixed w-full' :'w-0 h-0'} bg-white  overflow-hidden right-0 top-0  transition-all h-screen`}>
        <div className='flex justify-end p-6 cursor-pointer '>
        <img src={assets.cross_icon} className='w-7' onClick={()=>setShowMobileMenu(false)} alt="" />
        </div>
        <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-bold justify-center '>
          
          <li><a onClick={()=>setShowMobileMenu(false)} href="#Header" className=' text-center px-4 py-2 rounded-full '>Home</a></li>
          <li><a onClick={()=>setShowMobileMenu(false)} href="#About" className='inline-block px-4 py-2 rounded-full'>About</a></li>
          <li><a onClick={()=>setShowMobileMenu(false)} href="#Projects" className='inline-block px-4 py-2 rounded-full'>Projects</a></li>
          <li><a onClick={()=>setShowMobileMenu(false)} href="#Testimonails" className='inline-block px-4 py-2 rounded-full'>Testimonails</a></li>
         
        </ul>
      </div>
    </div>
  )
}

export default Navbar