import { Calendar, Users, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const destinations = [
  {
    id: 1,
    title: "Lucca Bike Tour",
    price: "34 €",
    schedule: "EVERY DAY",
    groupSize: "3-10 PP",
    description:
      "A tour of the city and its surroundings led by a professional guide ...",
    image: "/assets/images/Rectangle 16.png",
  },
  {
    id: 2,
    title: "Wine tasting In Tuscany",
    price: "34 €",
    schedule: "MONDAY",
    groupSize: "10-30 PP",
    description:
      "The real magic is here where you can enjoy the best Tuscan wine and eat ...",
    image: "/assets/images/Rectangle 16 (1).png",
  },
  {
    id: 3,
    title: "Cinque Terre Tour",
    price: "34 €",
    schedule: "TO BE DECIDED",
    groupSize: "10-50 PP",
    description:
      "Visiting the 5 Terre is a must, and you can never go there enough ...",
    image: "/assets/images/Rectangle 16 (2).png",
  },
  {
    id: 4,
    title: "Siena and Surroundings",
    price: "34 €",
    schedule: "TO BE DECIDED",
    groupSize: "5-10 PP",
    description:
      "Visit the beautiful Siena and the cities that surround it to experience ...",
    image: "/assets/images/Rectangle 16 (3).png",
  },
];

const PopularDestinations = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-playfair text-[#2D2D2D]">
            Explore Our Popular Destinations
          </h2>
          <div className="flex gap-3">
            <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-400">
              <ChevronLeft size={24} />
            </button>
            <button className="p-2 rounded-full bg-[#FF8C00] hover:bg-orange-600 transition text-white">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative h-[404px] w-full mb-4 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors z-10" />
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#2D2D2D] font-playfair uppercase tracking-tight">
                  {item.title}
                </h3>

                <div className="flex items-baseline gap-3">
                  <span className="text-gray-500 text-sm">from</span>
                  <span className="text-[#FF8C00] font-bold text-lg">
                    {item.price}
                  </span>
                </div>

                <div className="flex items-center justify-between  text-[#FF8C00] font-semibold text-[10px] sm:text-xs">
                  <div className="flex items-center gap-1 uppercase">
                    <Calendar size={14} />
                    {item.schedule}
                  </div>
                  <div className="flex items-center gap-1 uppercase">
                    <Users size={14} />
                    {item.groupSize}
                  </div>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
