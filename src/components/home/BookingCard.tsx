"use client";
import { useState } from 'react';
import { Users, Calendar, Clock, MapPin, Car, Search } from 'lucide-react';

export default function BookingCard() {
  const [activeTab, setActiveTab] = useState('public');

  const inputFields = [
    { label: "Number of people", icon: <Users size={16} />, placeholder: "Choose number" },
    { label: "Date", icon: <Calendar size={16} />, placeholder: "Choose Date" },
    { label: "Time", icon: <Clock size={16} />, placeholder: "Choose Time" },
    { label: "Tour", icon: <MapPin size={16} />, placeholder: "Select Tour" },
    { label: "Transportation", icon: <Car size={16} />, placeholder: "Select Transportation" },
  ];

  return (
   <div className='rounded-[12px]  bg-[#FFFFFF33] p-[20px] w-full mb-10'>


     <div className="w-full max-w-6xl mx-auto   rounded-[12px] overflow-hidden  shadow-2xl">
      {/* Tabs */}
      <div className="flex ;
">
        <button 
          onClick={() => setActiveTab('public')}
          className={`px-8 py-3  shrink-0 flex items-center gap-2 text-sm font-medium transition ${activeTab === 'public' ? 'bg-white text-orange-600' : ' bg-[#FFFFFF66] text-white hover:bg-white/5'}`}
        >
          <span className={`w-2 h-2 rounded-full ${activeTab === 'public' ? 'bg-orange-500' : 'bg-gray-400'}`}></span>
          Public Tours
        </button>
        <button 
          onClick={() => setActiveTab('private')}
          className={`px-8 py-3  shrink-0 flex items-center  rounded-tr-[12px] gap-2 text-sm font-medium transition  ${activeTab === 'private' ? 'bg-white text-orange-600' : ' bg-[#FFFFFF66] text-white hover:bg-white/5'}`}
        >
          <Users size={16} /> Private Tours
        </button>
      </div>

      <div className="p-4 bg-white grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-center rounded-r-[12px]  rounded-lb-[12px] max-[400px]:!rounded-tr-none">
        {inputFields.map((item, index) => (
          <div key={index} className="flex flex-col gap-1 px-2 border-r last:border-none border-gray-200">
            <label className="text-[10px] font-bold text-gray-800 uppercase flex items-center gap-1">
              {item.icon} {item.label}
            </label>
            <select className="text-xs text-gray-500 bg-transparent outline-none cursor-pointer">
              <option>{item.placeholder}</option>
            </select>
          </div>
        ))}
        <button className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg flex items-center justify-center transition ml-auto">
          <Search size={22} />
        </button>
      </div>
    </div>
   </div>
  );
}