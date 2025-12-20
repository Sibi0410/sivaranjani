import { IoIosContact } from "react-icons/io";
import { PiLineVerticalBold } from "react-icons/pi";
import {
  FaLinkedin,
  FaTruck,
  FaTruckArrowRight,
  FaTwitter,
} from "react-icons/fa6";
import { AiFillFacebook, AiFillInstagram } from "react-icons/ai";
import { TbMinusVertical } from "react-icons/tb";
import { IoReorderFourSharp } from "react-icons/io5";
import { GoDotFill } from "react-icons/go";

import "./App.css";

function App() {
  return (
    <>
      {/* Top Bar */}
      <div className="flex bg-violet-950 text-white p-4 text-sm">
        <div>Open Hours: Mon–Fri 8:00am–8:00pm</div>
        <div className="ml-6">Email: info@example.com</div>
        <div className="ml-6">Address: Sathiyabama Univ, OMR, Chennai</div>
        <div className="ml-auto mr-2">Login</div>
        <TbMinusVertical size={20} />
        <div className="flex gap-4 ml-2">
          <AiFillFacebook size={20} />
          <FaTwitter size={20} />
          <AiFillInstagram size={20} />
          <FaLinkedin size={20} />
        </div>
      </div>

      {/* Navbar */}
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <FaTruckArrowRight size={30} className="text-green-500" />
          <div className="font-bold text-2xl">Wastix</div>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-green-500 font-semibold cursor-pointer">
            Home
          </span>
          <span className="cursor-pointer">Services</span>
          <span className="cursor-pointer">Pages</span>
          <span className="cursor-pointer">Projects</span>
          <span className="cursor-pointer">Contact</span>
          <span className="cursor-pointer">Blog</span>
          <span className="font-semibold">(239)-543-217-0108</span>
          <PiLineVerticalBold size={30} />
          <IoIosContact size={28} />
          <button className="bg-green-500 px-4 py-2 rounded-2xl text-white font-semibold hover:bg-green-600">
            Request A Pickup
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-blue-100 min-h-screen p-16">
        <p className="text-green-700">Waste Pickup</p>
        <h1 className="font-bold text-4xl">Your waste pickup</h1>
        <h1 className="font-bold text-4xl">solutions</h1>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="flex justify-end gap-10 mt-20">
          <IoReorderFourSharp size={40} />
          <FaTruck size={40} />
        </div>

        <div className="flex justify-evenly mt-12">
          <div>
            <p className="font-bold">Dumpster Sizes</p>
            <p className="text-sm">Lorem ipsum dolor sit amet</p>
          </div>
          <div>
            <p className="font-bold">Waste Collection</p>
            <p className="text-sm">Lorem ipsum dolor sit amet</p>
          </div>
          <div>
            <p className="font-bold">Pickup Schedule</p>
            <p className="text-sm">Lorem ipsum dolor sit amet</p>
          </div>
        </div>
      </div>

      {/* About Us */}
      <div className="bg-green-300 p-16">
        <p className="text-green-600">About Us</p>
        <h2 className="font-bold text-3xl font-serif mt-2">
          Experience in waste disposal management services
        </h2>
        <p className="mt-4 text-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="grid gap-2 mt-6">
          <div className="flex items-center gap-2">
            <GoDotFill className="text-green-600" /> Giant Fishes Farming
          </div>
          <div className="flex items-center gap-2">
            <GoDotFill className="text-green-600" /> Water & Plant Filtration
          </div>
          <div className="flex items-center gap-2">
            <GoDotFill className="text-green-600" /> Seafood Import Export
          </div>
        </div>

        <button className="mt-6 bg-green-600 text-white px-4 py-2 rounded-2xl hover:bg-green-800">
          Contact Us
        </button>
      </div>
    </>
  );
}

export default App;
