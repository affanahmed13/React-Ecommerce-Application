import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStore, getStoreReviews, createStoreReview } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ui/ProductCard';
import { HiOutlineHeart, HiOutlineChatAlt2 } from 'react-icons/hi';
import toast from 'react-hot-toast';

function StarRating({ rating, size = 16 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <svg key={s} className={`${s <= rating ? 'text-amber-400' : 'text-gray-200'}`} width={size} height={size} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function StorePage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getStore(slug);
        setStore(data.store);
        setProducts(data.products || []);
        const { data: revs } = await getStoreReviews(data.store._id);
        setReviews(revs);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please login to review');
    setSubmitting(true);
    try {
      const { data } = await createStoreReview(store._id, reviewForm);
      setReviews([data, ...reviews]);
      setReviewForm({ rating: 5, title: '', comment: '' });
      toast.success('Review submitted!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" /></div>;
  if (!store) return <div className="text-center py-20"><p className="text-gray-500">Store not found</p></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Store Banner */}
      <div className="relative rounded-2xl overflow-hidden h-64 mb-8">
        <img src={store.banner || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200'} alt={store.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-6 left-6 flex items-center gap-4">
          <img src={store.logo} alt={store.name} className="w-16 h-16 rounded-xl border-2 border-white object-cover" />
          <div>
            <h1 className="text-2xl font-bold text-white">{store.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <StarRating rating={Math.round(store.rating)} />
              <span className="text-white/80 text-sm">{store.rating?.toFixed(1)} ({store.numReviews} reviews)</span>
              <span className="text-white/50 text-sm">|</span>
              <span className="text-white/80 text-sm">{store.followers?.length || 0} followers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white rounded-2xl border p-6 mb-8">
        <p className="text-gray-600">{store.description}</p>
      </div>

      {/* Products */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Products ({products.length})</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </div>

      {/* Reviews */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Store Reviews ({reviews.length})</h2>

        {/* Review Form */}
        {user && (
          <form onSubmit={handleReview} className="bg-white rounded-2xl border p-6 mb-6">
            <h3 className="font-semibold mb-4">Write a Review</h3>
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 block mb-2">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(s => (
                  <button key={s} type="button" onClick={() => setReviewForm({ ...reviewForm, rating: s })}>
                    <svg className={`w-7 h-7 ${s <= reviewForm.rating ? 'text-amber-400' : 'text-gray-200'} hover:text-amber-400 transition-colors`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            <input type="text" placeholder="Review title" value={reviewForm.title} onChange={e => setReviewForm({ ...reviewForm, title: e.target.value })} className="w-full px-4 py-2.5 border rounded-xl mb-3 text-sm" />
            <textarea placeholder="Share your experience..." value={reviewForm.comment} onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })} className="w-full px-4 py-2.5 border rounded-xl mb-3 text-sm h-24 resize-none" />
            <button type="submit" disabled={submitting} className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors disabled:opacity-50">
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No reviews yet. Be the first to review!</p>
          ) : reviews.map(r => (
            <div key={r._id} className="bg-white rounded-2xl border p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600">
                    {r.user?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{r.user?.name}</p>
                    <StarRating rating={r.rating} size={14} />
                  </div>
                </div>
                <span className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString()}</span>
              </div>
              {r.title && <p className="font-medium text-sm mt-3">{r.title}</p>}
              {r.comment && <p className="text-sm text-gray-600 mt-1">{r.comment}</p>}
              {r.reply?.text && (
                <div className="mt-3 ml-4 bg-gray-50 rounded-xl p-3">
                  <p className="text-xs font-medium text-gray-500 mb-1">Store Reply</p>
                  <p className="text-sm text-gray-700">{r.reply.text}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
