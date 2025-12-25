import Image from "next/image";
import { Calendar, Clock, ChevronDown } from "lucide-react";

const BookBike = () => {
  return (
    <div className="w-full bg-white overflow-x-clip">
      <section className="relative w-full bg-gradient-to-r from-[#FFD1A9] to-[#FFB085] min-h-[600px] lg:h-[600px] flex items-center">
        <div className="container mx-auto px-4  relative h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
            <div className="z-20 pt-12 pb-0 lg:py-0 order-1">
              <div className="bg-[#FFFFFF4D] backdrop-blur-md rounded-[30px] md:rounded-[40px] p-6 md:p-10 shadow-xl border border-white/20 max-w-[550px] mx-auto lg:mx-0">
                <h2 className="text-2xl md:text-3xl font-black text-[#333333] text-center mb-8">
                  Book Now Bike
                </h2>

                <form className="space-y-4 md:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[#333333] font-bold text-xs md:text-sm block ml-1">
                        Name and Surname
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your name and surname"
                        className="w-full p-3 md:p-4 rounded-xl border-none text-xs md:text-sm outline-none placeholder:text-gray-300 shadow-sm bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[#333333] font-bold text-xs md:text-sm block ml-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        className="w-full p-3 md:p-4 rounded-xl border-none text-xs md:text-sm outline-none placeholder:text-gray-300 shadow-sm bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[#333333] font-bold text-xs md:text-sm block ml-1">
                        Telephone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="Enter your telephone number"
                        className="w-full p-3 md:p-4 rounded-xl border-none text-xs md:text-sm outline-none placeholder:text-gray-300 shadow-sm bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[#333333] font-bold text-xs md:text-sm block ml-1">
                        Service Type
                      </label>
                      <div className="relative">
                        <select className="w-full p-3 md:p-4 rounded-xl border-none text-xs md:text-sm outline-none appearance-none bg-white text-gray-400 shadow-sm cursor-pointer">
                          <option>Select the service types</option>
                        </select>
                        <ChevronDown
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                          size={16}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[#333333] font-bold text-xs md:text-sm block ml-1">
                        Date
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Select the date"
                          className="w-full p-3 md:p-4 rounded-xl border-none text-xs md:text-sm outline-none placeholder:text-gray-300 shadow-sm bg-white"
                        />
                        <Calendar
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                          size={16}
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[#333333] font-bold text-xs md:text-sm block ml-1">
                        Time
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Select the time"
                          className="w-full p-3 md:p-4 rounded-xl border-none text-xs md:text-sm outline-none placeholder:text-gray-300 shadow-sm bg-white"
                        />
                        <Clock
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                          size={16}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center pt-2">
                    <button className="bg-[#FF8C00] hover:bg-orange-600 transition-all text-white font-bold py-3 px-14 rounded-2xl shadow-lg active:scale-95 text-sm md:text-base">
                      Book Now
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="relative w-full h-[300px] md:h-[450px] lg:h-full order-2 lg:order-2 overflow-visible">
              <div
                className="absolute 
                bottom-[-19px] 
              
                w-full lg:w-[120%] lg:bottom-[-35px]  xl:w-[724px] xl:right-[-39px]  xl:bottom-[-40px] 
                h-full lg:h-[110%] 
                z-30 pointer-events-none"
              >
                <Image
                  src="/assets/images/bike picture.png"
                  alt="Mountain Bike"
                  fill
                  className="object-contain object-bottom lg:object-right-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-20 lg:h-32 bg-white w-full"></div>
    </div>
  );
};

export default BookBike;
