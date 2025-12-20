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
import { GoDotFill } from 'react-icons/go'

function App() {
  return (
    <>
      <div className="flex bg-violet-950 text-white p-4 text-sm ">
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
    <div className='bg-green-300 h-169  text-left pl-5 pt-35'>
       <p className='text-green-600  '>About Us</p>
       <h2 className='font-bold text-3xl  font-serif'>Experience in waste <br />disposal management <br />services</h2>
       <h4>Loerm ipsum color sit amet consecutor.Nam quis belidum locking eu <br />id in.Quisque pattiar taotor blands numc sed ac id. Matis in runs libero <br />
       vivre.Consecutor leo nibh ac at amet.</h4>
       <div className='gird items-center'>
       <GoDotFill size={20} className='text-green-600 mt-6 '/>Glant Fishes Farming
       <GoDotFill size={20} className='text-green-600 mt-6'/>Water & Plants Filterations Systems
       <GoDotFill size={20} className='text-green-600 mt-6'/>Seafood Import Export
       </div>
<button className="mt-6 bg-green-600 text-white px-4 py-2 rounded-2xl hover:bg-green-800">
          Contact Us
        </button>
       
    </div>
    <div className='bg-white h-169 pt-10'>
      <h4 className='text-green-600'>Service Industry</h4>
      <h2 className='font-bold text-3xl font-serif'>A wide range of waste <br />disposal services</h2>
       </div>
       <div className='flex justify-between bg-green-600 p-25 text-white text-2xl font-serif'>
        <h1>Ok <br /><p className='text-sm ml-27'>Satisfied & Happy Clients</p></h1>
        <h1>O+ <br /><p className='text-sm ml-27'>Total Industies Served</p></h1>
        <h1 >O5k <br /><p className='text-sm ml-27'>Waste Picked & Dispose</p></h1>
       </div>
       <div className='bg-gray-300 h-130'>
      <div className='pt-5 text-left pl-180'>
      <h1 className='text-3xl font-bold font-serif '>Why choose our waste <br />disposal services</h1>
      <p className='text-sm pt-2'>lorem ipsum dolor sit amet consecutor. Nam quis bibendum lacina eu id <br />
      in.quise porator ortor blandit nucn sed ac id.Matis in nunc libero <br />
      vivera.consectetur leo nibh ac at amet.</p>
      <h2 className='font-semibold pl-15 pt-4'>Residential waste pickup</h2>
      <p className='pl-15 pt-2 text-sm'>Amet minim molllit no duis desertut lamo sit enim aliqua dolor <br />do amet sint velit</p>
      <h2 className='font-semibold pl-15 pt-4'>Roll off-dumpsters</h2>
       <p className='pl-15 pt-2 text-sm'>Amet minim molllit no duis desertut lamo sit enim aliqua dolor <br />do amet sint velit</p>
       
      </div>
      <div className=' text-left pl-35 mt-5 '>
      <button className='ml-146 text-white bg-green-600 p-1.5 rounded-2xl  hover:bg-green-800'>Contact Us</button>
    
      <h2 className='text-sm font-bold font-serif text-green-600'>For Emergency</h2>
      <h2 className='font-bold font-serif'>1-800-70400</h2>
      </div>
      </div>
      <div className='bg-emerald-600 h-100'>
       <h1 className='pt-25 font-bold text-white text-3xl font-serif'>Become our customer & get <br /> special service</h1>
       <button className='text-white bg-green-600 p-1.5 rounded-2xl mt-10'>Contact Us</button>
       <button className='text-white bg-emerald-700 p-1.5 rounded-2xl'>Get a Quotes</button>
      </div>
      <div className='bg-gray-500 h-69 text-left '>
       
        <p className='text-sm text-left pl-40'>Recycle Materials</p>
        <h1 className='font-serif text-2xl pl-40'>We collect,<br />recycle & <br />disposal all materials</h1>
        <div className=''>
        <div className='flex ml-160'>
        <GoDotFill size={20} className='text-green-700'/>
        <p className='text-sm text-right mr-70'>Steel</p>
        <GoDotFill size={20}  className='text-green-700'/>
        <p className='text-sm text-right mr-30'>Food & Grocery </p>
        </div>
        <div className=' flex ml-160  pt-2'>
        <GoDotFill size={20} className='text-green-700'/>
        <p className='text-sm text-right mr-60'>Plastic</p>
        <GoDotFill size={20} className='text-green-700'/>
        <p className='text-sm text-right mr-10'>Common Waste</p>
        </div>
        <div className='flex ml-160  pt-2'>
        <GoDotFill size={20} className='text-green-700'/>
        <p className='text-sm text-right mr-70'>Lights& Bulps</p>
        <GoDotFill size={20}className='text-green-700'/>
        <p className='text-sm '>Newspaper</p>
        </div>
        <div className='flex ml-160  pt-2  '>
        <GoDotFill size={20}className='text-green-700'/>
        <p className='text-sm text-right'>Books & Papers</p>
        <GoDotFill size={20}className='text-green-700'/>
        <p className='text-sm text-right'>Food & Grocery</p>
        <GoDotFill size={20}className='text-green-700'/> 
         <p className='text-sm text-right p-2'>Bottles</p>
         </div>
      </div>
      </div>
      <div>
        <p className='text-green-600 text center pt-20'>Our Article</p>
        <h1 className='font-bold font-serif text-4xl'>Get more update from <br />wastix</h1>
      </div>
      <div>
        
      </div>

      
       

        
      
    
    </>
  )
}

export default App
