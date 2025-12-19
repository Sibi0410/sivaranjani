import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { IoIosContact } from 'react-icons/io'
import { PiLineVerticalBold } from 'react-icons/pi'
import { FaLinkedin, FaTruck, FaTruckArrowRight, FaTwitter } from 'react-icons/fa6'
import { AiFillFacebook, AiFillInstagram } from 'react-icons/ai'
import { TbMinusVertical } from 'react-icons/tb'
import { IoReorderFourSharp } from 'react-icons/io5'

function App() {
  return (
    <>
      <div className="flex bg-violet-950 text-white p-4 text-sm w-screen ">
        <div className=''>Open Hours: Mon–Fri 8:00am–8:00pm</div>
        <div className='ml-15'>Email: info@example.com</div>
        <div className='ml-10'>Address: Sathiyabama Univ, OMR, Chennai</div>
        <div className='ml-34 gap-6'>Login</div>
        <TbMinusVertical size={20} />
        <div className='flex gap-10'>
        <AiFillFacebook size={20}/>
        <FaTwitter size={20} />
        <AiFillInstagram size={20} />
        <FaLinkedin size={20} />
        </div>

      </div >
      <div className="flex items-center justify-between px-3 py-2">

        <div className="flex items-center gap-2">
          <FaTruckArrowRight size={30} className="text-green-500" />
          <div className="font-bold text-2xl">Wastix</div>
        </div>

        
        <div className="flex items-center gap-6">
          <div className="text-green-500 font-semibold cursor-pointer">Home</div>
          <div className="cursor-pointer">Services</div>
          <div className="cursor-pointer">Pages</div>
          <div className="cursor-pointer">Projects</div>
          <div className="cursor-pointer">Contact</div>
          <div className="cursor-pointer">Blog</div>
          <div className="font-semibold">(239)-543-217-0108</div>

          <PiLineVerticalBold size={30} />
          <IoIosContact size={28} />

          <button className="bg-green-500 px-4 py-2 rounded-2xl text-white font-semibold hover:bg-green-600">
            Request A Pickup
          </button>
       
        </div>

      </div>
       <div className='bg-blue-100 h-169'>
          <div className='pl-30 pt-30'>
          <div className='text-green-700 text-left'>Waste Pickup</div>
          <div className='font-bold text-4xl text-left'>Your waste pickup</div>
          <div className='font-bold text-4xl text-left'>solutions</div>
          <div className='text-sm text-left'>Lorem ipsum dolor sit amet,consectutor adipiscing eit Turpis <br /> 
          
            ridiculus telius
          </div>
        </div>
      <div className=' flex mt-40'>
        <IoReorderFourSharp size={40} className='ml-155'/>
        <FaTruck size={40} className='ml-75' />
      </div>
      <div className='flex  ml-20 justify-evenly '>
      <div>
      <p className='font-bold  '>Dumpster Sizes</p>
      <h4 className='text-sm  '>lorem ipsum dolor sit amet <br className='text-center'/>conseculator eit</h4>
      </div>  
      
      <div >
        <p className='font-bold '> Waste Collection</p>
      <h4 className='text-sm'>lorem ipsum dolor sit amet <br />conseculator eit</h4>
      </div>
      
      <div>
        <p className='font-bold '>Pickup Schedule</p>
      <h4 className='text-sm '>lorem ipsum dolor sit amet <br />conseculator eit</h4>
      </div>
      </div>
      
    </div>
    <div className='bg-green-500 h-169'>
       dsfff
    </div>
      
    </>
  )
}

export default App
