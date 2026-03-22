import type { ReactNode } from "react";

interface FeatureSectionProps {
  title: string;
  description: string;
  image: string;
  imageSide?: 'left' | 'right';
  stats?: { label: string; value: string }[];
  categories?: string[];
  children?: ReactNode; // For any extra buttons or custom content
}

const FeatureSection = ({
  title,
  description,
  image,
  imageSide = 'right',
  stats = [],
  categories = [],
  children
}: FeatureSectionProps) => {
  
  // Logic to determine flex order
  const isImageLeft = imageSide === 'left';

  return (
    <section className="bg-white py-20 px-4">
      <div className={`max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-20 ${isImageLeft ? 'md:flex-row-reverse' : ''}`}>
        
        {/* 1. Content Side */}
        <div className="flex-1 space-y-8">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-serif leading-tight text-zinc-900">
              {title}
            </h2>
            <p className="text-zinc-600 text-md leading-relaxed max-w-xl">
              {description}
            </p>
          </div>

          {/* Children slot for CTA buttons etc. */}
          {children && <div>{children}</div>}

          {/* Stats Grid */}
          {stats.length > 0 && (
            <div className="flex flex-wrap gap-8 pt-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-3xl md:text-5xl font-serif text-zinc-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-zinc-500 font-medium whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 2. Image Side */}
        <div className="flex-1 relative w-full">
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-[#fee2e2] aspect-square md:aspect-4/3">
            {/* The Main Image */}
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover mix-blend-multiply" 
            />
            
            {/* Floating Category Tags (Optional) */}
            <div className="absolute top-8 right-8 flex flex-col gap-3">
              {categories.map((cat) => (
                <span 
                  key={cat} 
                  className="bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold shadow-sm border border-zinc-100 text-zinc-800 text-center"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeatureSection;