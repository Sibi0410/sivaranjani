import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import logo from "./assets/wastix.png"
import rs from "./assets/take.png"
import { IoIosContact } from 'react-icons/io'
import { PiLineVerticalBold } from 'react-icons/pi'
import { FaLinkedin, FaTruck, FaTruckArrowRight, FaTwitter } from 'react-icons/fa6'
import { AiFillFacebook, AiFillInstagram } from 'react-icons/ai'
import { TbMinusVertical } from 'react-icons/tb'
import { IoReorderFourSharp } from 'react-icons/io5'
import { GoDotFill } from 'react-icons/go'
import { SiBigbasket } from 'react-icons/si'


function App() {
  return (
    <>
    <head>
      <link rel="stylesheet"
 href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"></link>
    </head>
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
    <div className='bg-green-300 h-169  text-left px-20 pt-35'>
       <p className='text-green-600  '>About Us</p>
       <h2 className='font-bold text-3xl  font-serif'>Experience in waste <br />disposal management <br />services</h2>
       <h4>Loerm ipsum color sit amet consecutor.Nam quis belidum locking eu <br />id in.Quisque pattiar taotor blands numc sed ac id. Matis in runs libero <br />
       vivre.Consecutor leo nibh ac at amet.</h4>
       
        <ul className='space-y-3 py-5'>
          <li className='flex items-center gap-2'>
            <span className='w-2 h-2 rounded-full bg-green-400'></span>
            Glant Fishes Farming
            </li>
          <li className='flex items-center gap-2'>
            <span className='w-2 h-2 rounded-full bg-green-400'></span>
             Plants Filterations Systems
            </li>
          <li className='flex items-center gap-2'>
            <span className='w-2 h-2 rounded-full bg-green-400'></span>
            Seafood Import Export
            </li>
        </ul>

       {/* <GoDotFill size={20} className='text-green-600 mt-6 '/>Glant Fishes Farming
       <GoDotFill size={20} className='text-green-600 mt-6'/>Water & Plants Filterations Systems
       <GoDotFill size={20} className='text-green-600 mt-6'/>Seafood Import Export
       </div> */}
<button className="mt-6 bg-green-600 text-white px-4 py-2 rounded-2xl hover:bg-green-800">
          Contact Us
        </button>
        <section></section>
       
    </div>
    <section>
    <div className='bg-white pt-10'>
      <h4 className='text-green-600'>Service Industry</h4>
      <h2 className='font-bold text-3xl font-serif'>A wide range of waste <br />disposal services</h2>
     
      <div className='w-250 object-contain '>
      <img src={logo} alt="waste"  />
      </div>
        </div>
      
       <div className='flex justify-between bg-green-600 p-25 text-white text-2xl font-serif'>
        <h1>Ok <br /><p className='text-sm ml-27'>Satisfied & Happy Clients</p></h1>
        <h1>O+ <br /><p className='text-sm ml-27'>Total Industies Served</p></h1>
        <h1 >O5k <br /><p className='text-sm ml-27'>Waste Picked & Dispose</p></h1>
       </div>
       <div className='bg-gray-300 h-150'>
       <div className='text-left w-[420]px object-contain '>
      
      </div>
      <div className="flex items-start gap-10 ">

  {/* Image */}
  <div className="">
    <img
      src={rs}
      alt="take"
      className=" w-250 object-contain"
      
    />
  </div>

  {/* Text Content */}
  <div className="text-left py-20">
    <h1 className="text-3xl font-bold font-serif">
      Why choose our waste <br /> disposal services
    </h1>

    <p className="text-sm mt-3">
      Lorem ipsum dolor sit amet consectetur.
      Nam quis bibendum lacinia eu id in.
      Quisque porttitor tortor blandit nunc sed ac id.
      Mattis in nunc libero viverra.
    </p>

    <h2 className="font-semibold mt-6 px-8">
      Residential waste pickup
    </h2>
    <p className="text-sm mt-2 px-8">
      Amet minim mollit non duis deserunt lamo sit enim aliqua dolor do amet sint velit.
    </p>

    <h2 className="font-semibold mt-6 px-8">
      Roll off dumpsters
    </h2>
    <p className="text-sm mt-2 px-8">
      Amet minim mollit non duis deserunt lamo sit enim aliqua dolor do amet sint velit.
    </p>
  </div>

</div>
      <div className=' text-left px-35 mt-5'>
      <button className='ml-146 text-white bg-green-600 p-1.5 rounded-2xl  hover:bg-green-800'>Contact Us</button>
    
      <h2 className='text-sm font-bold font-serif text-green-600'>For Emergency</h2>
      <h2 className='font-bold font-serif '>1-800-70400</h2>
      </div>
      </div>
      </section>
      <section>
      <div className='bg-emerald-600 h-100'>
       <h1 className='pt-25 font-bold text-white text-3xl font-serif'>Become our customer & get <br /> special service</h1>
       <div className='gap-4 pt-10 flex justify-center'>
       <button className='text-white bg-green-600 p-1.5 rounded-2xl '>Contact Us</button>
       <button className='text-white bg-emerald-700 p-1.5 rounded-2xl '>Get a Quotes</button>
      </div>
      </div>
      <section className="bg-white-500 border-green-500">
        <div className='max-w-4xl mx-auto bg-green-400 rounded-3xl '>
  <div className="flex justify-between px-12 py-16 text-left text-white ">
    
    {/* Left Content */}
    <div>
      <p className="text-sm text-green-300 mb-2 px-20">
        Recycle Materials
      </p>

      <h1 className="font-serif text-2xl leading-snug px-20">
        We collect, <br />
        recycle & <br />
        disposal all materials
      </h1>
    </div>
    <div className="grid grid-cols-2 gap-x-16">
      
      <ul className="space-y-3">
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-600"></span>
          Steel
        </li>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Plastic
        </li>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Lights & Bulbs
        </li>
     
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Books & Papers
        </li>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Bottles
        </li>
         </ul>
         <ul className='space-y-3'>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Food & Grocery
        </li>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Commom Waste
        </li>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
         Newspaper
        </li>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
        Food & Grocery
        </li>
      </ul>
    </div>
    </div>
  </div>
</section>
 </section>
      <section className='h-169'>
      <div>
        <p className='text-green-600 text center pt-20'>Our Article</p>
        <h1 className='font-bold font-serif text-4xl'>Get more update from <br />wastix</h1>
      </div>
      </section>
     
      <section className='h-120 bg-gray-400'>
        <h1 className='font-extrabold text-4xl font-serif pt-40'>Subscribe to our <br />newsletter</h1>
        <div className=' flex justify-center mt-8 mb-8 '>
        <div className=' border border-gray-500 max-w-xl rounded-2xl bg-white mt-5'>
        <input type="Email" placeholder=''className='flex-1 px-35 py-3 text-sm outline-none ' />
        <button className='bg-green-400 hover:bg-green-700 px-4 py-3 rounded-2xl'>Subscribe</button>
        </div>
        </div>
        <footer className="bg-emerald-800 text-white">
  <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

    {/* Brand */}
    <div className='text-left px-8'>
      <h1 className="text-2xl font-bold">Wastix</h1>
      <p className="text-sm text-gray-300 mt-4">
        Lorem ipsum dolor sit amet consectetur.
        Nam quis bibendum lacinia eu id.
      </p>
      <p className="text-sm text-gray-300 mt-4">
        Lorem ipsum dolor sit amet consectetur.
        Nam quis bibendum lacinia eu id.
      </p>
    </div>

    {/* Links */}
    <div className='text-left px-20'>
      <h2 className="font-semibold mb-4">Links</h2>
      <ul className="text-gray-300 space-y-2 text-sm items-center">
        <li className="hover:text-green-400 cursor-pointer">About Us</li>
        <li className="hover:text-green-400 cursor-pointer">Services</li>
        <li className="hover:text-green-400 cursor-pointer">Case</li>
        <li className="hover:text-green-400 cursor-pointer">Request Pickup</li>
        <li className="hover:text-green-400 cursor-pointer">Contact Us</li>
      </ul>
    </div>

    {/* Working Hours */}
    <div className='px-8 text-left'>
      <h2 className="font-semibold mb-4">Working Hours</h2>
      <p className="text-sm text-gray-300">
        Tincidunt neque pretium lectus donec risus.
      </p>
      <p className="text-sm text-gray-300 mt-2">
        Mon – Fri: 9:00AM – 6:00PM
      </p>
      <p className="text-sm text-gray-300">
        Sat – Sun: 8:00AM – 4:00PM
      </p>
    </div>

    {/* Contact */}
    <div className='text-left px-8'>
      <h2 className="font-semibold mb-4">Get In Touch</h2>
      <p className="text-sm text-gray-300">
        Add: Sathyabama Univ, OMR, Chennai
      </p>
      <p className="text-sm text-gray-300">
        Email: example@info.com
      </p>
      <p className="text-sm text-gray-300">
        Phone: 333 666 0000
      </p>

      <div className="flex gap-4 mt-4">
        <i className="fa-brands fa-facebook-f cursor-pointer hover:text-green-400"></i>
        <i className="fa-brands fa-twitter cursor-pointer hover:text-green-400"></i>
        <i className="fa-brands fa-instagram cursor-pointer hover:text-green-400"></i>
        <i className="fa-brands fa-linkedin-in cursor-pointer hover:text-green-400"></i>
      </div>
    </div>

  </div>

  {/* Bottom Bar */}
  <div className="border-t border-emerald-700 py-4 text-center text-sm text-gray-400">
    © 2023 Rathish Priyadharshan. All Rights Reserved.
  </div>
</footer>

</section>
    



      
       

        
      
    
    </>
  )
}

export default App
