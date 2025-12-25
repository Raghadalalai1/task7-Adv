import Image from "next/image";

const servicesData = [
  {
    id: 1,
    title: "Bike and rickshaw rental",
    description: "Book your quality vehicle quickly for an hour or all day!",
    image: "/assets/images/Rectangle 18 (1).png",
    hasBadge: true,
  },
  {
    id: 2,
    title: "Guided tour of the countryside",
    description:
      "Live the real Lucchese experience by visiting the suburbs by bike!",
    image: "/assets/images/Rectangle 19.png",
  },
  {
    id: 3,
    title: "Taxi and NCC service",
    description:
      "Do you need not only a bike but also a driver? Then you have found the right place!",
    image: "/assets/images/Rectangle 20.png",
  },
  {
    id: 4,
    title: "Bus Package",
    description:
      "Do you need not only a bike but also a driver? Then you have found the right place!",
    image: "/assets/images/Rectangle 20 (1).png",
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => (
            <div key={service.id} className="group flex flex-col">
              <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-[30px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-[#2D2D2D] leading-tight">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-[90%]">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
