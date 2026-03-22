import { Star, Plus } from 'lucide-react';

interface FoodItem {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
}

const FoodMenu = () => {
  // 1. JSON Data Structure
  const menuData: FoodItem[] = [
    {
      id: 1,
      name: "Classic Cheeseburger",
      price: 12.99,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop",
      category: "Burgers"
    },
    {
      id: 2,
      name: "Pepperoni Passion",
      price: 18.50,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=500&auto=format&fit=crop",
      category: "Pizza"
    },
    {
      id: 3,
      name: "Grilled Ribeye Steak",
      price: 28.00,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=500&auto=format&fit=crop",
      category: "Steaks"
    },
    {
      id: 4,
      name: "Crispy Chicken Wings",
      price: 10.99,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=500&auto=format&fit=crop",
      category: "Sides"
    }
  ];

  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-serif text-zinc-900">
              Popular Dishes
            </h2>
            <p className="text-zinc-500 text-md max-w-lg">
              Check out our most-ordered meals this week. Hand-picked by our chefs.
            </p>
          </div>
          <button className="bg-zinc-100 text-zinc-900 px-8 py-3 rounded-full font-bold hover:bg-zinc-200 transition-colors">
            View Full Menu
          </button>
        </div>

        {/* 2. Grid for Food Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuData.map((item) => (
            <div 
              key={item.id} 
              className="group border-white shadow-xl rounded-2xl p-4 border hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden rounded-[32px] mb-6">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Star size={14} className="fill-[#ef232c] text-[#ef232c]" />
                  <span className="text-xs font-bold text-zinc-900">{item.rating}</span>
                </div>
              </div>

              {/* Text Info */}
              <div className="px-2 pb-2 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#ef232c] uppercase tracking-widest">
                    {item.category}
                  </p>
                  <h3 className="text-xl font-bold text-zinc-900 leading-tight">
                    {item.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-2xl font-serif font-black text-zinc-900">
                    ${item.price.toFixed(2)}
                  </span>
                  
                  {/* Add to Cart Button */}
                  <button className="bg-[#ef232c] text-white p-3 rounded-2xl hover:bg-red-700 transition-all hover:rotate-12 active:scale-90">
                    <Plus size={24} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodMenu;