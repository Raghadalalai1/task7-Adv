import { Map, Award, UserCheck, ThumbsUp } from "lucide-react";

const features = [
  {
    id: 1,
    icon: <Map size={40} className="text-[#FF8C00]" />,
    title: "Complete Packages For All Your Wishes",
  },
  {
    id: 2,
    icon: <Award size={40} className="text-[#FF8C00]" />,
    title: "Over 30 Years Of Experience",
  },
  {
    id: 3,
    icon: <UserCheck size={40} className="text-[#FF8C00]" />,
    title: "Expert Guides For You",
  },
  {
    id: 4,
    icon: <ThumbsUp size={40} className="text-[#FF8C00]" />,
    title: "Guaranteed fun at the best price!",
  },
];

export default function AboutFeatures() {
  return (
    <section className="w-full py-16 px-4 md:px-10 bg-gradient-to-r from-[#FFDAB9] to-[#FFB38A]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-[#FFE4D0]/60 backdrop-blur-sm rounded-[30px] p-8 flex flex-col items-center text-center transition-transform hover:scale-105"
            >
              <div className="mb-6">{feature.icon}</div>

              <h3 className="text-[#333] font-bold text-sm md:text-base leading-snug max-w-[180px]">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
