import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: ['Home', 'About Us', 'Restaurant', 'Blog', 'Contact'],
    resource: ['Blog', 'Service', 'FAQs', 'Pricing & Plans', '404'],
    payment: ['Visa', 'MasterCard', 'PayPal']
  };

  return (
    <footer className="bg-[#0a0a0a] text-white pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. Top Section: Logo & Primary Contact */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-serif font-bold italic">SpeedyEats</h2>
          </div>
          
          <div className="space-y-2 text-right w-full md:w-auto">
            <p className="text-2xl md:text-3xl font-serif">0123 456 789</p>
            <p className="text-zinc-400 hover:text-white transition-colors cursor-pointer text-lg">
              supportspeedyeats@gmail.com
            </p>
          </div>
        </div>

        {/* 2. Middle Section: Bio & Link Grids */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16">
          {/* Bio & Socials */}
          <div className="md:col-span-4 space-y-8">
            <p className="text-zinc-400 leading-relaxed text-lg">
              At Speedy Eats, we pride ourselves on delivering meals quickly. Whether craving a burger, salad, or pizza, our menu features local options, ensuring every meal is delightful. Enjoy ordering from home!
            </p>
            <div className="flex gap-6">
              <Facebook className="text-[#ef232c] cursor-pointer hover:scale-110 transition-transform" size={24} />
              <Twitter className="text-[#ef232c] cursor-pointer hover:scale-110 transition-transform" size={24} />
              <Linkedin className="text-[#ef232c] cursor-pointer hover:scale-110 transition-transform" size={24} />
              <Instagram className="text-[#ef232c] cursor-pointer hover:scale-110 transition-transform" size={24} />
            </div>
          </div>

          {/* Spacer for desktop */}
          <div className="hidden md:block md:col-span-1"></div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-xl font-serif font-bold">Navigation</h4>
            <ul className="space-y-4 text-zinc-400">
              {footerLinks.navigation.map(link => (
                <li key={link} className="hover:text-white transition-colors cursor-pointer">{link}</li>
              ))}
            </ul>
          </div>

          {/* Resource Links */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-xl font-serif font-bold">Resource</h4>
            <ul className="space-y-4 text-zinc-400">
              {footerLinks.resource.map(link => (
                <li key={link} className="hover:text-white transition-colors cursor-pointer">{link}</li>
              ))}
            </ul>
          </div>

          {/* Payment Methods */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-xl font-serif font-bold">Payment method</h4>
            <ul className="space-y-4 text-zinc-400">
              {footerLinks.payment.map(link => (
                <li key={link} className="hover:text-white transition-colors cursor-pointer">{link}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Bottom Section: Copyright */}
        <div className="pt-8 border-t border-zinc-800 text-center text-sm text-zinc-500">
          <p>
            © {currentYear} <span className="text-white">Speedy Eats.</span> All rights reserved. 
            Designed by <span className="text-[#ef232c] cursor-pointer hover:underline">Vrushal</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;