import { Link } from 'react-router-dom';
import { HiOutlineHeart, HiStar } from 'react-icons/hi';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const wl = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const exists = wl.find(w => (w.id || w._id) === product._id);
    if (exists) {
      localStorage.setItem('wishlist', JSON.stringify(wl.filter(w => (w.id || w._id) !== product._id)));
    } else {
      wl.push({ _id: product._id, name: product.name, image: product.images?.[0], price: product.price, slug: product.slug });
      localStorage.setItem('wishlist', JSON.stringify(wl));
    }
  };

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden card-hover border border-gray-100/50">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <img src={product.images?.[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider z-10 shadow-lg shadow-cyan-500/30">
            New
          </span>
        )}
        {product.comparePrice && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-full z-10 shadow-lg shadow-pink-500/30">
            -{Math.round((1 - product.price / product.comparePrice) * 100)}%
          </span>
        )}
        <button onClick={handleWishlist} className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 shadow-lg z-10">
          <HiOutlineHeart size={18} className="text-gray-600" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
          <button onClick={() => addItem(product)} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold py-2.5 rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/30 active:scale-[0.98]">
            Add to Cart
          </button>
        </div>
      </div>
      <div className="p-4">
        <p className="text-[11px] uppercase tracking-wider text-cyan-600 font-semibold mb-1">{product.category?.name || 'Category'}</p>
        <Link to={`/product/${product.slug}`} className="block font-medium text-sm hover:text-cyan-600 transition-colors truncate">
          {product.name}
        </Link>
        <div className="flex items-center gap-1 mt-1.5">
          <HiStar size={14} className="text-amber-400" />
          <span className="text-xs text-gray-500">{product.rating?.toFixed(1) || '0.0'} ({product.numReviews || 0})</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-blue-600">${(product.price ?? 0).toFixed(2)}</span>
          {product.comparePrice && <span className="text-sm text-gray-400 line-through">${product.comparePrice.toFixed(2)}</span>}
        </div>
      </div>
    </div>
  );
}
