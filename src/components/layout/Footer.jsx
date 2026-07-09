import { Link } from 'react-router-dom';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="mt-20" style={{ background: 'linear-gradient(135deg, #0c1222 0%, #0f172a 40%, #1e1b4b 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="text-2xl font-black mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">SHOP</span>
              <span className="text-white">HUB</span>
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">Your premier destination for quality products. Shop with confidence across all categories.</p>
            <div className="flex gap-3 mt-5">
              {['T', 'F', 'I', 'Y'].map(s => (
                <span key={s} className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-gray-400 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:text-white hover:border-transparent cursor-pointer transition-all duration-300">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Shop</h4>
            <div className="space-y-2.5 text-sm">
              <Link to="/shop" className="block text-gray-400 hover:text-cyan-400 transition-colors">All Products</Link>
              <Link to="/shop?sort=newest" className="block text-gray-400 hover:text-cyan-400 transition-colors">New Arrivals</Link>
              <Link to="/shop?sort=best" className="block text-gray-400 hover:text-cyan-400 transition-colors">Best Sellers</Link>
              <Link to="/shop?sort=sale" className="block text-gray-400 hover:text-cyan-400 transition-colors">Sale</Link>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Support</h4>
            <div className="space-y-2.5 text-sm">
              <Link to="/contact" className="block text-gray-400 hover:text-cyan-400 transition-colors">Contact Us</Link>
              <Link to="/about" className="block text-gray-400 hover:text-cyan-400 transition-colors">About Us</Link>
              <span className="block text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer">Shipping Info</span>
              <span className="block text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer">Returns</span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Contact</h4>
            <div className="space-y-3 text-sm">
              <span className="flex items-center gap-2 text-gray-400"><HiOutlineMail className="text-cyan-400" /> support@shophub.com</span>
              <span className="flex items-center gap-2 text-gray-400"><HiOutlinePhone className="text-cyan-400" /> +1 (800) 123-4567</span>
              <span className="flex items-center gap-2 text-gray-400"><HiOutlineLocationMarker className="text-cyan-400" /> 123 Commerce St, NY 10001</span>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; 2026 ShopHub. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
