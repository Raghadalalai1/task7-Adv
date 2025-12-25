import Image from "next/image";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/images/julia-solonina-Csja8O0sbOw-unsplash 1 (2).png"
          alt="About Us Background"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-4xl px-6 text-center text-white">
        <h1 className="font-[family-name:var(--font-playfair)] italic text-4xl md:text-6xl mb-6 leading-tight drop-shadow-lg">
          Our team cares about your full relax
        </h1>

        <p className="font-[family-name:var(--font-inter)] text-base md:text-lg leading-relaxed mb-10 max-w-3xl mx-auto opacity-90 drop-shadow-md">
          But I must explain to you how all this mistaken idea of denouncing
          pleasure and praising pain was born and I will give you a complete
          account of the system, and expound the actual teachings of the great
          explorer of the truth, the master-builder of human happiness.
        </p>

        <div className="flex justify-center">
          <Link
            href="/packages"
            className="border-2 border-white/80 hover:border-white text-white px-8 py-3 rounded-full transition-all duration-300 hover:bg-white/10 backdrop-blur-sm text-sm md:text-base font-medium"
          >
            View our Tour Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
