"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Lyod Gomez",
    image: "/assets/images/Ellipse 4.png",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure",
  },
  {
    id: 2,
    name: "Lyod Gomez",
    image: "/assets/images/Ellipse 4 (1).png",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 px-4 md:px-[50px] lg:px-[250px] mx-auto bg-white">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-bold text-[#333]">Happy Customers Says</h2>

        <div className="flex gap-3">
          <button className="p-3 rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button className="p-3 rounded-full bg-[#FF8C00] text-white hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="relative bg-white border border-gray-100 rounded-[30px] p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-center mb-6">
              <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-sm">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <h3 className="text-center text-lg font-semibold text-gray-700 mb-6">
              {item.name}
            </h3>

            <div className="absolute top-40 left-8 opacity-10">
              <Quote
                size={40}
                className="text-[#FF8C00] rotate-180"
                fill="currentColor"
              />
            </div>

            <p className="text-gray-500 leading-relaxed text-center px-4">
              {item.text}
            </p>

            <div className="absolute bottom-8 right-8 opacity-10">
              <Quote size={40} className="text-[#FF8C00]" fill="currentColor" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
