import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#' },
    { name: 'Menu', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <nav className="relative bg-white text-zinc-900 p-4 border-b border-zinc-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* 1. Left: Logo */}
        <div className="flex-1">
          <div className="text-2xl font-serif font-bold italic">
            Speedy<span className="text-[#ef232c]">Eats</span>
          </div>
        </div>

        {/* 2. Center: Desktop Menu */}
        <div className="hidden md:flex flex-none space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-md font-medium hover:text-sky-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* 3. Right: Order Button & Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <button className="hidden md:block bg-zinc-900 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-zinc-800 transition-all active:scale-95">
            Order Now
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 hover:bg-zinc-100 rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Slider */}
      <div 
        className={`fixed inset-0 z-50 transform md:hidden transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Overlay */}
        <div 
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />

        {/* The Drawer */}
        <div className="absolute right-0 h-full w-72 bg-white p-8 shadow-2xl flex flex-col">
          <div className="flex justify-end mb-8">
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-zinc-100 rounded-full">
              <X size={24} />
            </button>
          </div>
          
          <div className="flex flex-col space-y-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-2xl font-bold border-b border-zinc-50 pb-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            
            <button className="bg-zinc-900 text-white w-full py-4 rounded-xl font-bold mt-4">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;