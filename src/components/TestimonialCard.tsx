import { Star } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  image: string;
  rating: number;
}

const TestimonialCard = ({ quote, name, role, image, rating }: TestimonialCardProps) => {
  return (
    <div className="bg-[#f9f9f9] rounded-2xl md:rounded-3xl p-8 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      {/* 1. Star Rating */}
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={i < Math.floor(rating) ? "fill-[#ef232c] text-[#ef232c]" : "text-zinc-300"}
            // Logic for a "half-star" look if needed
            strokeWidth={i === 4 ? 3 : 2} 
          />
        ))}
      </div>

      {/* 2. Quote Text */}
      <p className="text-zinc-700 leading-relaxed italic mb-8 grow">
        "{quote}"
      </p>

      {/* 3. Divider */}
      <div className="h-px bg-zinc-200 w-full mb-6" />

      {/* 4. Author Info */}
      <div className="flex items-center gap-4">
        <img 
          src={image} 
          alt={name} 
          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
        />
        <div>
          <h4 className="font-bold text-zinc-900 text-lg">{name}</h4>
          <p className="text-xs text-zinc-500 uppercase tracking-wider">{role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Amira K.",
      role: "Customer of this website",
      quote: "QuickEat saved my night! Food came hot, fresh, and faster than expected. This is my go-to from now on.",
      image: "https://i.pravatar.cc/150?u=amira",
      rating: 5
    },
    {
      name: "Jared L.",
      role: "Customer of this website",
      quote: "Tons of restaurant choices and super easy to order. I love the clean interface and fast delivery!",
      image: "https://i.pravatar.cc/150?u=jared",
      rating: 5
    },
    {
      name: "Raj M.",
      role: "Customer of this website",
      quote: "I ordered from three different places this week every time was smooth and seamless. Highly recommended!",
      image: "https://i.pravatar.cc/150?u=raj",
      rating: 5
    }
  ];

  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Content */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif text-zinc-900">
            What Our Customers Are Saying
          </h2>
          <p className="text-zinc-500 text-md">
            Real reviews from happy food lovers across the city.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <TestimonialCard key={index} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;