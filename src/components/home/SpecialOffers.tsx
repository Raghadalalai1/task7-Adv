import Image from "next/image";

const SpecialOffers = () => {
  return (
    <section className="relative w-full  overflow-visible">
      <div className="bg-[#FFD7A8] w-full relative">
        <div className="container mx-auto px-4 md:px-12">
          <div className="flex flex-col lg:grid lg:grid-cols-2 items-center">
            <div className="z-20 flex justify-center lg:justify-start mb-[50px] py-10 md:py-16 lg:py-24 md:mb-[80px]">
              <div className="bg-white/40 backdrop-blur-md rounded-[30px] md:rounded-[40px] p-6 md:p-10 lg:p-12 max-w-lg text-center shadow-sm border border-white/20">
                <h2 className="text-xl md:text-3xl font-extrabold text-[#2D2D2D] font-inter mb-4 leading-tight">
                  Get Special Offers for Organizations
                </h2>
                <p className="text-gray-700 text-xs md:text-base font-inter mb-6 md:mb-8 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry&apos;s
                  standard dummy text ever since the 1500s.
                </p>
                <button className="bg-[#FF8C00] hover:bg-orange-600 transition-colors text-white font-bold py-2.5 px-8 md:py-3 md:px-10 rounded-xl text-sm md:text-base">
                  Contact Us
                </button>
              </div>
            </div>

            <div className="relative w-full h-[300px] md:h-[450px] lg:h-[600px] lg:static">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-0 w-[90%] md:w-[70%] lg:w-[55%] h-[120%] z-10">
                <Image
                  src="/assets/images/stock-photo-traveler-tourist-woman-in-casual-clothes-hat-camera-point-thumb-finger-back-aside-on-workspace-area-2063722232-removebg-preview 1.png"
                  alt="Special Offers"
                  fill
                  priority
                  quality={100}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
