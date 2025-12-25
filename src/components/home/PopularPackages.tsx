import Image from "next/image";
import {
  Calendar,
  Map,
  Tag,
  Headphones,
  Bike,
  User,
  Droplets,
  Ticket,
  Bus,
  Users,
  MapPin,
  DollarSign,
} from "lucide-react";

const packages = [
  {
    image: "/assets/images/Rectangle 21.png",
    title: "BIKE / RICKSHAW",
    price: "10",
    features: [
      { icon: <Calendar size={18} />, text: "Your bike for a day" },
      { icon: <Map size={18} />, text: "City App" },
      { icon: <Tag size={18} />, text: "Discount on Rickshaw" },
      { icon: <Headphones size={18} />, text: "Guaranteed Support" },
    ],
  },
  {
    image: "/assets/images/Rectangle 21 (1).png",
    title: "BIKE TOURS",
    price: "30",
    features: [
      { icon: <Bike size={18} />, text: "A Mountain Bike Included" },
      { icon: <User size={18} />, text: "A Guide For You" },
      { icon: <Droplets size={18} />, text: "Bottle of water" },
      { icon: <Headphones size={18} />, text: "Guaranteed Support" },
    ],
  },
  {
    image: "/assets/images/Rectangle 21 (2).png",
    title: "BUS TRIPS",
    price: "45",
    features: [
      { icon: <Ticket size={18} />, text: "Park ticket" },
      { icon: <Bus size={18} />, text: "Return bus" },
      { icon: <Users size={18} />, text: "Companion" },
      { icon: <Headphones size={18} />, text: "Guaranteed Support" },
    ],
  },
  {
    image: "/assets/images/Rectangle 21 (3).png",
    title: "TRANSFER",
    price: "10",
    features: [
      { icon: <User size={18} />, text: "Personal Driver" },
      { icon: <MapPin size={18} />, text: "Wherever You Want" },
      { icon: <DollarSign size={18} />, text: "At the best price" },
      { icon: <Headphones size={18} />, text: "Guaranteed Support" },
    ],
  },
];

const PopularPackages = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#333333] mb-12 text-left">
          The Most Popular Packages
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="bg-white rounded-[32px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col h-full hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-[340px] w-full">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-[#333333] font-extrabold text-lg mb-4 tracking-wide">
                  {pkg.title}
                </h3>

                <div className="flex items-start mb-8">
                  <span className="text-gray-400 text-lg mt-1 mr-1">€</span>
                  <span className="text-[#FF8C00] text-5xl font-black leading-none">
                    {pkg.price}
                  </span>
                  <span className="text-gray-400 text-sm self-end ml-1 mb-1">
                    /day
                  </span>
                </div>

                <ul className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className="flex items-center text-gray-600 text-[15px] font-medium"
                    >
                      <span className="text-[#FFB085] mr-3">
                        {feature.icon}
                      </span>
                      {feature.text}
                    </li>
                  ))}
                </ul>

                <button className="w-full py-3.5 border-2 border-[#FFAC82] text-[#FF8C00] font-bold rounded-full hover:bg-[#FF8C00] hover:text-white transition-colors duration-300">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularPackages;
