import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/endpoints';
import ProductCard from '../components/ui/ProductCard';
import { HiOutlineHeart } from 'react-icons/hi';

export default function WishlistPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

  useEffect(() => {
    if (wishlist.length > 0) {
      const ids = wishlist.map(w => w.id || w._id).filter(Boolean);
      if (ids.length) {
        getProducts({ ids: ids.join(','), limit: 50 })
          .then(({ data }) => {
            const prods = data.products || data.data || data || [];
            setProducts(prods.filter(p => ids.includes(p._id)));
          })
          .catch(() => {})
          .finally(() => setLoading(false));
        return;
      }
    }
    setLoading(false);
  }, []);

  if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
      <p className="text-gray-500 mb-8">{wishlist.length} items saved</p>
      {wishlist.length === 0 ? (
        <div className="text-center py-20">
          <HiOutlineHeart size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-6">Save items you love to your wishlist</p>
          <Link to="/shop" className="btn-primary inline-block">Explore Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
