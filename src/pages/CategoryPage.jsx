import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ui/ProductCard';
import { getProducts, getCategories } from '../api/endpoints';

export default function CategoryPage() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setLoading(true);
    getCategories().then(({ data }) => {
      const cats = data.categories || data.data || data;
      const cat = cats.find(c => c.slug === slug);
      setCategory(cat);
      if (cat) {
        getProducts({ category: cat._id, sort }).then(({ data: pData }) => setProducts(pData.products || pData.data || pData || [])).catch(() => {});
      }
    }).catch(() => {}).finally(() => setLoading(false));
  }, [slug, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {category && (
        <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden mb-8 bg-gradient-to-r from-gray-900 to-gray-700 flex items-center">
          <div className="relative z-10 px-8 md:px-12">
            <p className="text-gray-300 text-sm uppercase tracking-wider mb-2">Category</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white capitalize">{category.name}</h1>
            {category.description && <p className="text-gray-300 mt-2">{category.description}</p>}
          </div>
        </div>
      )}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-gray-500">{loading ? 'Loading...' : `${products.length} products`}</p>
        <select value={sort} onChange={e => setSort(e.target.value)} className="text-sm border rounded-lg px-3 py-2 outline-none focus:border-black">
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Best Rating</option>
        </select>
      </div>
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => <div key={i} className="bg-gray-100 rounded-2xl aspect-square animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
