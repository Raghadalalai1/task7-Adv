import Image from "next/image";

const stats = [
  { id: 1, value: "20+", label: "Years", subLabel: "Experience" },
  { id: 2, value: "100+", label: "Happy", subLabel: "Customer" },
  { id: 3, value: "15+", label: "Choice", subLabel: "of Services" },
  { id: 4, value: "10+", label: "Professional", subLabel: "Guides" },
];

export default function AboutContent() {
  return (
    <section className="py-20 px-4 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
          <div className="relative p-4 md:p-6 border border-gray-100 rounded-[40px] shadow-sm w-full max-w-[550px]">
            <div className="relative w-full h-[300px] sm:h-[400px] overflow-hidden rounded-[30px]">
              <Image
                src="/assets/images/Rectangle 22.png"
                alt="Center of Lucca"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <span className="text-gray-400 font-medium text-sm tracking-widest uppercase mb-4 block">
            Welcome to our site!
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#333] leading-tight mb-8">
            We Are The Center Of Lucca To Offer You The Best
          </h2>

          <p className="text-gray-500 leading-relaxed mb-10 text-sm md:text-base">
            We are right in the center of Lucca to offer you the real city life!
            With years of experience in practically every tourism sector, with
            us you can find complete packages at the lowest price, to travel and
            learn and have fun all without worries and without stress. What are
            you waiting for, book a bright evening, a trip to beautiful Tuscany
            or a personal tour for you!
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.id} className="flex flex-col">
                <span className="text-2xl md:text-3xl font-extrabold text-[#FF8C00] mb-1">
                  {stat.value}
                </span>
                <span className="text-gray-400 text-xs md:text-sm uppercase leading-tight">
                  {stat.label} <br /> {stat.subLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
