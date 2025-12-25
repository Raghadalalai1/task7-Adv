import BookingCard from "./BookingCard";

export default function Hero({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative min-h-[100vh] w-full flex flex-col items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-cover bg-center -z-10"
        style={{
          backgroundImage:
            "url('/assets/images/julia-solonina-Csja8O0sbOw-unsplash 1 (1).png')",
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="text-center mt-40 md:mt-0 ">
        <h1 className="text-4xl md:text-7xl font-serif italic text-white mb-4 drop-shadow-xl animate-fade-in">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>

      <BookingCard />
    </section>
  );
}
