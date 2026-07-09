import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { HiOutlineSearch, HiOutlineShoppingBag, HiOutlineUser, HiOutlineHeart, HiOutlineMenu, HiOutlineX, HiOutlineChevronDown, HiOutlineLogout } from 'react-icons/hi';
import { getCategories } from '../../api/endpoints';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [categories, setCategories] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    getCategories().then(({ data }) => setCategories(data.categories || data.data || data)).catch(() => {});
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => { if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenu(false); };
    if (userMenu) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [userMenu]);

  const handleSearch = (e) => { e.preventDefault(); if (search.trim()) { navigate(`/shop?search=${search}`); setSearch(''); } };

  return (
    <>
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white text-center text-xs py-2 tracking-wider uppercase font-medium">
        Free Shipping on orders over $100 &bull; 30-Day Returns &bull; New Collections Available
      </div>
      <nav className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-2xl shadow-lg shadow-black/5 border-b border-white/20' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-8">
              <button className="md:hidden p-2 -ml-2" onClick={() => setMobileMenu(!mobileMenu)}>
                {mobileMenu ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
              </button>
              <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-600">SHOP</span>
                <span className="text-gray-800">HUB</span>
              </Link>
              <div className="hidden md:flex items-center gap-6 ml-10">
                {categories.slice(0, 6).map(cat => (
                  <Link key={cat._id} to={`/category/${cat.slug}`} className="text-sm font-medium text-gray-600 hover:text-cyan-600 transition-colors capitalize relative group">
                    {cat.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300 rounded-full" />
                  </Link>
                ))}
                <Link to="/shop" className="text-sm font-medium text-gray-600 hover:text-cyan-600 transition-colors relative group">
                  All
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300 rounded-full" />
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-3 md:gap-5">
              <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-100/80 backdrop-blur-sm rounded-full px-4 py-2 border border-transparent focus-within:border-cyan-300 focus-within:bg-white transition-all">
                <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} className="bg-transparent text-sm outline-none w-40 lg:w-56" />
                <button type="submit"><HiOutlineSearch size={18} className="text-gray-400 hover:text-cyan-500 transition-colors" /></button>
              </form>
              <Link to="/wishlist" className="hidden md:block p-2 hover:text-cyan-600 transition-colors"><HiOutlineHeart size={22} /></Link>
              <Link to="/cart" className="relative p-2 hover:text-cyan-600 transition-colors">
                <HiOutlineShoppingBag size={22} />
                {itemCount > 0 && <span className="absolute -top-1 -right-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-lg shadow-cyan-500/30">{itemCount}</span>}
              </Link>
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button onClick={() => setUserMenu(!userMenu)} className="flex items-center gap-1 p-2 hover:text-cyan-600 transition-colors">
                    <HiOutlineUser size={22} />
                    <HiOutlineChevronDown size={14} />
                  </button>
                  {userMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-white/90 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-black/10 border border-white/50 py-2 z-50">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="font-semibold text-sm">{user.user?.name}</p>
                        <p className="text-xs text-gray-500">{user.user?.email}</p>
                      </div>
                      <Link to="/account" className="block px-4 py-2.5 text-sm hover:bg-cyan-50 hover:text-cyan-700 transition-colors" onClick={() => setUserMenu(false)}>My Account</Link>
                      <Link to="/orders" className="block px-4 py-2.5 text-sm hover:bg-cyan-50 hover:text-cyan-700 transition-colors" onClick={() => setUserMenu(false)}>My Orders</Link>
                      {user.user?.role === 'admin' && <Link to="/admin" className="block px-4 py-2.5 text-sm hover:bg-cyan-50 hover:text-cyan-700 transition-colors" onClick={() => setUserMenu(false)}>Admin Panel</Link>}
                      {(user.user?.role === 'seller' || user.user?.role === 'admin') && <Link to="/seller" className="block px-4 py-2.5 text-sm hover:bg-cyan-50 hover:text-cyan-700 transition-colors" onClick={() => setUserMenu(false)}>Seller Dashboard</Link>}
                      <button onClick={() => { logout(); setUserMenu(false); }} className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                        <HiOutlineLogout size={16} /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-full hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/25">Sign In</Link>
              )}
            </div>
          </div>
        </div>
        {mobileMenu && (
          <div className="md:hidden border-t bg-white/95 backdrop-blur-2xl absolute w-full shadow-2xl">
            <div className="px-4 py-4 space-y-3">
              <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-full px-4 py-2">
                <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="bg-transparent text-sm outline-none flex-1" />
                <button type="submit"><HiOutlineSearch size={18} /></button>
              </form>
              {categories.map(cat => (
                <Link key={cat._id} to={`/category/${cat.slug}`} className="block text-sm font-medium capitalize py-1.5 hover:text-cyan-600 transition-colors" onClick={() => setMobileMenu(false)}>{cat.name}</Link>
              ))}
              <Link to="/shop" className="block text-sm font-medium py-1.5 hover:text-cyan-600 transition-colors" onClick={() => setMobileMenu(false)}>All Products</Link>
              <Link to="/wishlist" className="block text-sm font-medium py-1.5 hover:text-cyan-600 transition-colors" onClick={() => setMobileMenu(false)}>Wishlist</Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
