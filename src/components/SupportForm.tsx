import { Send, Mail, User, MessageSquare } from 'lucide-react';

const SupportForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted");
  };

  return (
    <section className="bg-white py-24 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header Content */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif text-zinc-900">
            Get in Touch
          </h2>
          <p className="text-zinc-500 text-lg">
            Have a question or feedback? We'd love to hear from you.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-[#f9f9f9] rounded-[40px] p-8 md:p-12 shadow-sm border border-zinc-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-700 ml-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all text-zinc-900"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-700 ml-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-white border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all text-zinc-900"
                  required
                />
              </div>
            </div>

            {/* Message Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-700 ml-2">Message</label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-6 text-zinc-400" size={20} />
                <textarea 
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full bg-white border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all text-zinc-900 resize-none"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full bg-[#ef232c] text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-red-700 transition-all hover:scale-[1.01] active:scale-95 shadow-lg shadow-red-100 mt-4"
            >
              Send Message
              <Send size={20} />
            </button>
          </form>
        </div>

        {/* Quick Contact Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
          <div className="p-6 bg-white rounded-3xl border border-zinc-100 shadow-sm">
            <p className="text-zinc-400 text-sm mb-1 uppercase font-bold tracking-widest">Call Us</p>
            <p className="text-xl font-serif text-zinc-900">0123 456 789</p>
          </div>
          <div className="p-6 bg-white rounded-3xl border border-zinc-100 shadow-sm">
            <p className="text-zinc-400 text-sm mb-1 uppercase font-bold tracking-widest">Email Us</p>
            <p className="text-xl font-serif text-zinc-900">supportspeedyeats@gmail.com</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportForm;