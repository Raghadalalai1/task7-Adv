import React from "react";
import Image from "next/image";

const stats = [
  { value: "20+", label: "Years Experience" },
  { value: "100+", label: "Happy Customer" },
  { value: "15+", label: "Choice of Services" },
  { value: "10+", label: "Professional Guides" },
];

const AboutUs = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative flex justify-center ">
            <div className="relative w-full max-w-[500px] aspect-[430/620]">
              <Image
                src="/assets/images/about picture.png"
                alt="About Tuscany Tours"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          <div className="flex flex-col space-y-6">
            <div>
              <span className="text-[#333333] font-semibold tracking-[0.2em] text-[10px] md:text-xs uppercase mb-3 block font-inter">
                WELCOME TO OUR SITE!
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#2D2D2D] font-playfair leading-tight">
                We are the best company for your visit
              </h2>
            </div>

            <p className="text-gray-500 leading-relaxed font-inter text-sm md:text-base max-w-xl">
              After decades of experience, and a whole life in Lucca, we offer
              you the most complete tourism service in the city. In addition to
              having bikes and rickshaws to have as much fun as you want, you
              have the choice of tour guides with whom to tour and drivers for
              your every need! We offer packages in the way that you get the
              most at the lowest price. Book with us and we will always be
              available for you!
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col gap-1">
                  <span className="text-2xl md:text-4xl font-bold text-[#FF8C00] font-playfair">
                    {stat.value}
                  </span>
                  <span className="text-gray-400 text-[10px] md:text-[11px] font-bold uppercase tracking-wider leading-[1.2]">
                    {stat.label.split(" ").map((word, i) => (
                      <React.Fragment key={i}>
                        {word} <br />
                      </React.Fragment>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
