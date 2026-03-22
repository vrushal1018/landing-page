import { UtensilsCrossed, Home } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  images: string[];
}

const Hero = ({ title, subtitle, ctaText, ctaLink, images }: HeroProps) => {
  // We double the images array to create a seamless infinite loop
  const marqueeImages = [...images, ...images];

  return (
    <section className="bg-white pt-16 pb-24 overflow-hidden">
      {/* 1. Breadcrumb & Text Content */}
      <div className="max-w-6xl mx-auto text-center px-4 mb-16">
        <div className="flex items-center justify-center gap-2 text-zinc-500 text-sm mb-6">
          <Home size={16} />
          <span>Welcome to SpeedyEats</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-serif text-zinc-900 mb-6 tracking-tight">
          {title}
        </h1>
        
        <p className="text-lg text-zinc-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        <a
          href={ctaLink}
          className="inline-flex items-center gap-2 bg-[#ef232c] text-white px-8 py-4 rounded-full font-bold hover:bg-red-700 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-200"
        >
          <UtensilsCrossed size={20} />
          {ctaText}
        </a>
      </div>

      {/* 2. Marquee Slider */}
      <div className="relative flex overflow-x-hidden group">
        <div className="flex animate-marquee whitespace-nowrap py-4">
          {marqueeImages.map((src, index) => (
            <div 
              key={index} 
              className="mx-4 w-[350px] h-fit shrink-0 overflow-hidden rounded-[40px] border-12 border-white shadow-xl"
            >
              <img 
                src={src} 
                alt="Restaurant atmosphere" 
                className="w-full h-fit object-cover"
              />
            </div>
          ))}
        </div>

        {/* This second div is the "ghost" that follows the first to make it infinite */}
        <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap py-4">
          {marqueeImages.map((src, index) => (
            <div 
              key={`ghost-${index}`} 
              className="mx-4 w-[350px] h-fit shrink-0 overflow-hidden rounded-[40px] border-12 border-white shadow-xl"
            >
              <img 
                src={src} 
                alt="Restaurant atmosphere" 
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Global CSS for the Animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;