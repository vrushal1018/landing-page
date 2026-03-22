import { Truck, Clock, Utensils, ShieldCheck } from 'lucide-react';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  bgColor: string;
}

const Services = () => {
  const services: ServiceItem[] = [
    {
      id: 1,
      title: "Fresh Food",
      description: "We use only the highest quality, locally sourced ingredients for every single order.",
      icon: <Utensils className="text-[#ef232c]" size={32} />,
      bgColor: "bg-red-50"
    },
    {
      id: 2,
      title: "Fast Delivery",
      description: "Our dedicated riders ensure your food arrives hot and fresh in under 30 minutes.",
      icon: <Truck className="text-sky-500" size={32} />,
      bgColor: "bg-sky-50"
    },
    {
      id: 3,
      title: "24/7 Support",
      description: "Have a question? Our support team is available around the clock to help you out.",
      icon: <Clock className="text-emerald-500" size={32} />,
      bgColor: "bg-emerald-50"
    },
    {
      id: 4,
      title: "Secure Payment",
      description: "We use industry-standard encryption to keep your transaction data safe and private.",
      icon: <ShieldCheck className="text-orange-500" size={32} />,
      bgColor: "bg-orange-50"
    }
  ];

  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Content */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif text-zinc-900">
            Why Choose Us?
          </h2>
          <p className="text-zinc-500 text-md max-w-2xl mx-auto">
            We don't just deliver food; we deliver an experience built on quality, speed, and reliability.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group relative border-white shadow-lg md:shadow-xl p-10 rounded-2xl border transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon Container */}
              <div className={`w-20 h-20 ${service.bgColor} rounded-[24px] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                {service.icon}
              </div>

              {/* Text Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-zinc-900 font-serif">
                  {service.title}
                </h3>
                <p className="text-zinc-500 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Subtle Decorative Element */}
              <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-1 bg-[#ef232c] rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;