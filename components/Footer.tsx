export default function Footer() {
  return (
    <footer className="relative bg-[#050505] text-white pt-24 pb-12 border-t border-[#ff6a00]/30 mt-32">
      {/* Top subtle gradient glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-black via-[#ff6a00] to-black opacity-50"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#ff6a00] to-[#ff9900] mb-4 block">
              JRINK
            </span>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              From fruit to fuel. Engineered for performance, delivering cold-pressed intensity with no compromise.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-[#ff6a00] transition-colors text-sm">All Products</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#ff6a00] transition-colors text-sm">Subscriptions</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#ff6a00] transition-colors text-sm">Find a Store</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-[#ff6a00] transition-colors text-sm">FAQ</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#ff6a00] transition-colors text-sm">Shipping</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#ff6a00] transition-colors text-sm">Returns</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#ff6a00] transition-colors text-sm">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">Stay energized. Join our community for exclusive drops and performance tips.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-md px-4 py-2 text-sm text-white focus:outline-none focus:border-[#ff6a00]/50 w-full transition-colors"
                title="Email Address"
              />
              <button 
                type="button"
                className="bg-[#ff6a00] hover:bg-[#ff8022] text-white px-4 py-2 rounded-md font-medium transition-colors"
              >
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} JRINK Nutrition. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors text-xs">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors text-xs">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
