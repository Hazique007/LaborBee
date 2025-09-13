import React from 'react'
import Profile from "../assets/images/arbaz.png";
import { CheckBadgeIcon, ClockIcon } from "@heroicons/react/24/solid";
import { FaCaretUp,FaBoxOpen, FaStar, FaMoneyBill  } from "react-icons/fa";

import { FaPercent, FaRupeeSign } from "react-icons/fa";
import TopBar from '../components/Topbar';

const DetailsPage = () => {
  return (
    <div className='bg-[#E7E7E7] h-screen w-screen'>
      <TopBar />
        <div className='flex flex-col p-5 '>
            <div><p className='font-bold text-5xl text-black font-Poppins'>Plumber</p></div>
            <div><p className='text-gray-500 font-normal text-xl '>Fix all your needs</p></div>


            
        </div>

       

      
        <div className="flex items-center space-x-6 p-4 bg-[#E7E7E7] rounded-lg">
          <div className='flex-shrink-0'>
            <img src={Profile} alt="Profile" className="h-35 w-35 rounded-full object-cover border-4 border-black" />

          </div>

          <div className="flex flex-col h-37 justify-between p-4 bg-[#E7E7E7]  rounded-lg ">
      {/* Name + Verified Badge */}
      <div className="flex items-center space-x-1">
        <p className="text-xl font-bold text-black">Mr. Arbaz Rashid</p>
        <span className="bg-yellow-300 text-black rounded-full p-1">
          <CheckBadgeIcon className="w-4 h-4" />
        </span>
        <p className='text-gray-400 font-semibold'>(He/Him)</p>
      </div>

      {/* Rating */}
      <div className="text-black font-semibold text-sm flex items-center space-x-1">
        <span>★5</span>
        <span className="text-gray-500">(69k+ bookings)</span>
      </div>

      {/* Dotted line */}
      {/* <hr className="border-dotted border-black" /> */}

      {/* Time + Experience + Status */}
      <div className="flex flex-col text-sm text-gray-700 space-y-1">
        {/* Clock + Time */}
        <div className="flex items-center space-x-2">
          <ClockIcon className="w-4 h-4 text-yellow-400" />
          <span>32 mins away | 4.3Kms</span>
        </div>

        {/* Experience */}
        <p>12+ years of experience</p>

        {/* Status */}
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 bg-green-500 rounded-full inline-block"></span>
          <span className=" font-semibold">Idle</span>
        </div>
      </div>
    </div>
        </div>

      <div className=' flex flex-row   justify-evenly '>
      <div className='flex flex-row items-center justify-evenly p-2 bg-[#E7E7E7] border-2 border-black rounded-lg mt-5'>
      
      {/* Left icon circle */}
      <div className='flex gap-2'>
        <div className="flex items-center justify-center w-10 h-10 bg-black rounded-full mt-2">
        <FaPercent className="text-yellow-400 text-sm" />
      </div>
      
      
      {/* Right text section */}
      <div className='flex flex-col '>
        <p className='text-lg font-semibold text-black'>Flat <FaRupeeSign className="inline-block" />50 OFF</p>
        <p className='text-md font-semibold text-gray-600'>Over <FaRupeeSign className="inline-block" />499</p>
      </div>
      </div>

    </div>
    <div className='flex flex-row items-center justify-evenly p-2 bg-[#E7E7E7] border-2 border-black rounded-lg mt-5'>
      
      {/* Left icon circle */}
      <div className='flex gap-2'>
        <div className="flex items-center justify-center w-10 h-10 bg-black rounded-full mt-2">
        <FaPercent className="text-yellow-400 text-sm" />
      </div>
      
      
      {/* Right text section */}
      <div className='flex flex-col '>
        <p className='text-lg font-semibold text-black'>20% OFF</p>
        <p className='text-md font-semibold text-gray-600'>on first order</p>
      </div>
      </div>

    </div>
    <div className='flex flex-row items-center justify-evenly p-2 bg-[#E7E7E7] border-2 border-black rounded-lg mt-5'>
      
      {/* Left icon circle */}
      <div className='flex gap-2'>
        <div className="flex items-center justify-center w-10 h-10 bg-black rounded-full mt-2">
        <FaPercent className="text-yellow-400 text-sm" />
      </div>
      
      
      {/* Right text section */}
      <div className='flex flex-col  leading-tight '>
        <p className='text-lg font-semibold text-black'>Flat <FaRupeeSign className="inline-block" />90 OFF</p>
        <p className='text-md font-semibold text-gray-600'>Over <FaRupeeSign className="inline-block" />999</p>
      </div>
      </div>

    </div>
       
      </div>

      <div className='bg-[#d9d9d9] w-screen h-3 pb-2 mt-4'>

      </div>
      <div className="flex flex-row justify-between items-center gap-4 p-4 overflow-x-auto">
      {/* Package */}
      <div className="flex flex-col items-center">
        <img
          src={Profile}
          alt="Package"
          className="w-24 h-24 object-cover rounded-md"
        />
        <p className="mt-2 text-sm font-semibold text-black">Packages</p>
      </div>

      {/* Plumbing */}
      <div className="flex flex-col items-center">
        <img
          src={Profile}
          alt="Plumbing"
          className="w-24 h-24 object-cover rounded-md"
        />
        <p className="mt-2 text-sm font-semibold text-black">Plumbing</p>
      </div>

      {/* Plumb Cleaning */}
      <div className="flex flex-col items-center">
        <img
          src={Profile}
          alt="Plumb Cleaning"
          className="w-24 h-24 object-cover rounded-md"
        />
        <p className="mt-2 text-sm font-semibold text-black">Plumb Cleaning</p>
      </div>

      {/* Plumb Repairing */}
      <div className="flex flex-col items-center">
        <img
          src={Profile}
          alt="Plumb Repairing"
          className="w-24 h-24 object-cover rounded-md"
        />
        <p className="mt-2 text-sm font-semibold text-black">Plumb Repairing</p>
      </div>
    </div>
    <div className='bg-[#d9d9d9] w-screen h-3 mt-1'></div>



    <div className='flex flex-col  mt-5 h-screen bg-[#E7E7E7]  w-screen'>
      <div className='flex  justify-between '>
      <div className='p-5 '>
        <p className='text-black font-bold text-3xl'> Packages</p>
      </div>
      <div className=" text-gray-500 text-5xl mr-5 ">
      <FaCaretUp  />
    </div>
      </div>

    <div>
    <div className="flex flex-row justify-between items-start p-5 bg-[#E7E7E7]    w-full max-w-2xl">
      
      {/* Left Content */}
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <FaBoxOpen className="text-yellow-300 text-2xl" />
          <p className="text-xl font-bold text-yellow-400">PACKAGE</p>
        </div>

        {/* Title */}
        <p className="font-bold text-black text-lg mb-1">Plumber Services (2 Washroom)</p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-gray-600 mb-1">
          <FaStar className="text-yellow-400" />
          <span className="font-semibold">2.7 Star Rating</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2 mb-1">
          <div className="flex items-center text-black font-semibold text-lg">
            <FaRupeeSign className="mr-1" />
            <span>1089</span>
          </div>
          <div className="line-through text-gray-500 text-sm flex items-center">
            <FaRupeeSign className="mr-0.5" />
            <span>1500</span>
          </div>
        </div>

        {/* Per service */}
        <div className="flex items-center gap-2 mt-1 text-green-700 font-medium">
          <FaMoneyBill />
          <span>545 per service</span>
        </div>
      </div>

      {/* Right Placeholder Image */}
      <div className="ml-4">
        <img
          src={Profile}
          alt="Package"
          className="h-50 object-cover rounded-md w-60 "
          // style={{ height:"100%" }}
        />
      </div>
    </div>
   <div className='px-5'>
   <hr className="border-t border-dotted border-black my-4 w-full " />

   </div>
   <div className="flex flex-row justify-between items-start p-5 bg-[#E7E7E7]    w-full max-w-2xl">
      
      {/* Left Content */}
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <FaBoxOpen className="text-yellow-300 text-2xl" />
          <p className="text-xl font-bold text-yellow-400">PACKAGE</p>
        </div>

        {/* Title */}
        <p className="font-bold text-black text-lg mb-1">Plumber Services (2 Washroom)</p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-gray-600 mb-1">
          <FaStar className="text-yellow-400" />
          <span className="font-semibold">2.7 Star Rating</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2 mb-1">
          <div className="flex items-center text-black font-semibold text-lg">
            <FaRupeeSign className="mr-1" />
            <span>1089</span>
          </div>
          <div className="line-through text-gray-500 text-sm flex items-center">
            <FaRupeeSign className="mr-0.5" />
            <span>1500</span>
          </div>
        </div>

        {/* Per service */}
        <div className="flex items-center gap-2 mt-1 text-green-700 font-medium">
          <FaMoneyBill />
          <span>545 per service</span>
        </div>
      </div>

      {/* Right Placeholder Image */}
      <div className="ml-4">
        <img
          src={Profile}
          alt="Package"
          className="h-50 object-cover rounded-md w-60 "
          // style={{ height:"100%" }}
        />
      </div>
    </div>
   <div className='px-5'>
   <hr className="border-t border-dotted border-black my-4 w-full " />

   </div>

   <div className="flex flex-row justify-between items-start p-5 bg-[#E7E7E7]    w-full max-w-2xl">
      
      {/* Left Content */}
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <FaBoxOpen className="text-yellow-300 text-2xl" />
          <p className="text-xl font-bold text-yellow-400">PACKAGE</p>
        </div>

        {/* Title */}
        <p className="font-bold text-black text-lg mb-1">Plumber Services (2 Washroom)</p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-gray-600 mb-1">
          <FaStar className="text-yellow-400" />
          <span className="font-semibold">2.7 Star Rating</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2 mb-1">
          <div className="flex items-center text-black font-semibold text-lg">
            <FaRupeeSign className="mr-1" />
            <span>1089</span>
          </div>
          <div className="line-through text-gray-500 text-sm flex items-center">
            <FaRupeeSign className="mr-0.5" />
            <span>1500</span>
          </div>
        </div>

        {/* Per service */}
        <div className="flex items-center gap-2 mt-1 text-green-700 font-medium">
          <FaMoneyBill />
          <span>545 per service</span>
        </div>
      </div>

      {/* Right Placeholder Image */}
      <div className="ml-4">
        <img
          src={Profile}
          alt="Package"
          className="h-50 object-cover rounded-md w-60 "
          // style={{ height:"100%" }}
        />
      </div>
    </div>
   <div className='px-5'>
   <hr className="border-t border-dotted border-black my-4 w-full " />

   </div>
    </div>


    

     
    </div>



    </div>
  )
}

export default DetailsPage