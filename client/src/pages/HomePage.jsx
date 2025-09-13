import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaStar, FaClock } from "react-icons/fa";
import { FaChevronDown, FaLocationDot } from "react-icons/fa6";
import { MdPlumbing, MdCarpenter, MdBuild, MdElectricalServices } from "react-icons/md";
import Profile from "../assets/images/arbaz.png";
import Logo from "../assets/images/logo.png";

const HomePage = () => {
  const [activeTab, setActiveTab] = useState("Plumber");

  const tabs = [
    { name: "Plumber", icon: <MdPlumbing className="text-4xl text-gray-700" /> },
    { name: "Carpenter", icon: <MdCarpenter className="text-4xl text-gray-700" /> },
    { name: "Mechanic", icon: <MdBuild className="text-4xl text-gray-700" /> },
    { name: "Welder", icon: <MdElectricalServices className="text-4xl text-gray-700" /> },
  ];

  return (
    <div className="bg-[#e6e6e6] w-screen h-screen flex flex-col font-poppins overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 w-full bg-[#171716] h-[70px] flex items-center justify-between px-4 rounded-bl-[30px] rounded-br-[30px] shadow-lg z-20">
        <img src={Logo} alt="Logo" className="h-40 w-40 rounded-full object-cover" />
        <img src={Profile} alt="Profile" className="h-12 w-12 rounded-full object-cover" />
      </div>

      {/* Yellow Section */}
      <div className="bg-[#fcc004] h-[33%] w-full shadow-xl rounded-bl-[30px] rounded-br-[30px] relative flex flex-col items-center justify-center">
        <div className="w-screen h-[90px] absolute top-[50px] left-1/2 transform -translate-x-1/2 flex items-center justify-center space-x-2 bg-[#a07d0a] p-3 px-5 rounded-bl-[30px] rounded-br-[30px] shadow-md z-15">
          <div className="flex justify-between items-center w-full">
            <div className="flex flex-col mt-5">
              <div className="flex items-center space-x-2">
                <FaLocationDot className="text-white text-2xl" />
                <div className="flex flex-col">
                  <div className="flex items-center space-x-1">
                    <p className="text-white text-xl font-bold">Centre Point</p>
                    <FaChevronDown className="text-white text-sm" />
                  </div>
                  <p className="text-white text-sm">Near Samad road, Opp to...</p>
                </div>
              </div>
            </div>
            <p className="text-white text-lg cursor-pointer mt-8">Edit</p>
          </div>
        </div>
        <p className="text-8xl text-center font-extrabold text-black mt-25">OFFER</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Search */}
        <div className="relative w-full max-w-md mx-auto p-4">
          <input
            type="text"
            placeholder="Bathroom, Cleaning, Fan Installation..."
            className="w-full p-3 pl-4 pr-10 rounded-[10px] border border-black bg-[#dddcdc] text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black cursor-pointer mr-3" />
        </div>

        {/* Tabs */}
        <div className="overflow-x-auto px-4 pt-5">
          <div className="flex justify-between space-x-7 px-2">
            {tabs.map((tab) => (
              <div
                key={tab.name}
                className="flex flex-col items-center cursor-pointer"
                onClick={() => setActiveTab(tab.name)}
              >
                {tab.icon}
                <p className={`text-black text-lg font-medium ${activeTab === tab.name ? "font-bold" : ""}`}>
                  {tab.name}
                </p>
                {activeTab === tab.name && (
                  <div className="h-1 w-15 bg-yellow-400 rounded-full transition-all duration-300 ease-in-out mt-1"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="p-4">
          <h2 className="text-xl font-bold text-black mb-3 mt-3">Recommended for You</h2>

          {[...Array(4)].map((_, index) => (
            <Link to="/details" key={index}>
              <div className="bg-[#e6e6e6] p-4 flex items-center border-b-2 border-gray-400 px-2 pb-3 hover:bg-gray-200 transition duration-200">
                <img
                  src={Profile}
                  alt="Profile"
                  className="w-24 h-24 rounded-[10px] object-cover border-2 border-gray-400"
                />
                <div className="ml-4 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-bold text-black">Arbaz Rashid</p>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-400 text-lg" />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600 mt-1">
                    <FaClock className="mr-2 text-[#fcc004]" />
                    <p>32 mins away</p>
                  </div>
                  <p className="text-red-500 mt-1 font-semibold">Busy</p>
                  <p className="text-black font-bold text-lg mt-2">₹450/hour</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
