import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ui/ProductCard';
import { getProduct, getReviews, createReview, getProducts } from '../api/endpoints';
import { HiStar, HiOutlineHeart, HiOutlineMinus, HiOutlinePlus, HiShoppingCart } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const { data } = await getProduct(slug);
        setProduct(data);
        if (data.sizes?.length) setSelectedSize(data.sizes[0]);
        if (data.colors?.length) setSelectedColor(data.colors[0]);
        const [revRes, relRes] = await Promise.all([
          getReviews(data._id || data.id),
          getProducts({ category: data.category?._id || data.category?.id, limit: 5 }),
        ]);
        setReviews(revRes.data.reviews || revRes.data || []);
        setRelated((relRes.data?.products || relRes.data || []).filter((p) => (p._id || p.id) !== (data._id || data.id)).slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetch();
    window.scrollTo(0, 0);
  }, [slug]);

  const handleAdd = () => {
    setAdding(true);
    addItem(product, qty, selectedSize, selectedColor);
    setTimeout(() => setAdding(false), 800);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500 text-lg">Product not found</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : ['https://placehold.co/600x600/e2e8f0/64748b?text=No+Image'];
  const discount = product.comparePrice ? Math.round((1 - product.price / product.comparePrice) * 100) : 0;

  const renderStars = (rating) =>
    [...Array(5)].map((_, i) => (
      <HiStar key={i} size={16} className={i < Math.round(rating) ? 'text-amber-400' : 'text-gray-200'} />
    ));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-black transition-colors">Products</Link>
        {product.category && (
          <>
            <span>/</span>
            <Link to={`/category/${product.category.slug}`} className="hover:text-black transition-colors">
              {product.category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-gray-900 font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 group cursor-crosshair">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-150"
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">New</span>
            )}
            {discount > 0 && (
              <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">-{discount}%</span>
            )}
            <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white shadow-lg transition-all">
              <HiOutlineHeart size={20} />
            </button>
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    i === selectedImage ? 'border-black ring-2 ring-black/10' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-6">
          <div>
            {product.category && (
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">{product.category.name}</p>
            )}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">{product.name}</h1>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center">{renderStars(product.rating || 0)}</div>
              <span className="text-sm text-gray-500">
                {product.rating?.toFixed(1) || '0.0'} ({product.numReviews || 0} reviews)
              </span>
            </div>
            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-3xl font-bold">${(product.price ?? 0).toFixed(2)}</span>
              {product.comparePrice && (
                <span className="text-lg text-gray-400 line-through">${product.comparePrice.toFixed(2)}</span>
              )}
              {discount > 0 && (
                <span className="text-sm font-semibold text-red-500 bg-red-50 px-2.5 py-0.5 rounded-full">Save {discount}%</span>
              )}
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* Size Selector */}
          {product.sizes?.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-3">
                Size <span className="text-gray-400 font-normal">— {selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[3rem] h-10 px-4 rounded-lg text-sm font-medium border transition-all ${
                      selectedSize === s
                        ? 'border-black bg-black text-white'
                        : 'border-gray-300 text-gray-700 hover:border-gray-900'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selector */}
          {product.colors?.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-3">
                Color <span className="text-gray-400 font-normal">— {selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    title={c}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === c ? 'border-black scale-110' : 'border-gray-300 hover:border-gray-500'
                    }`}
                    style={{ backgroundColor: c.toLowerCase() }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                disabled={qty <= 1}
                className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <HiOutlineMinus size={16} />
              </button>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-14 h-11 text-center text-sm font-medium border-x border-gray-300 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                onClick={() => setQty(qty + 1)}
                className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <HiOutlinePlus size={16} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={adding}
              className="flex-1 flex items-center justify-center gap-3 bg-black text-white h-12 rounded-xl font-medium text-sm hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-70"
            >
              <HiShoppingCart size={20} className={adding ? 'animate-bounce' : ''} />
              {adding ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>

          {/* Features */}
          {product.features?.length > 0 && (
            <div className="border-t border-gray-100 pt-6 mt-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-3">Features</h3>
              <ul className="space-y-2.5">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <section className="border-t border-gray-100 pt-12 mb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight">Customer Reviews</h2>
          <span className="text-sm text-gray-500">{reviews.length} review{reviews.length !== 1 ? 's' : ''}</span>
        </div>
        {reviews.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-2xl">
            <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {reviews.map((rev, i) => (
              <div key={rev._id || i} className="bg-gray-50 rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-2">{renderStars(rev.rating)}</div>
                {rev.title && <h4 className="font-semibold text-sm mb-1">{rev.title}</h4>}
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{rev.comment}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="font-medium">{rev.user?.name || 'Anonymous'}</span>
                  <span>{rev.createdAt ? new Date(rev.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : ''}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Write Review Form */}
        {user ? (
          <div id="write-review" className="bg-white rounded-2xl border p-6 md:p-8">
            <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
            <ReviewForm productId={product._id} onReviewSubmitted={(newReview) => setReviews([newReview, ...reviews])} />
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-2xl">
            <p className="text-gray-500 mb-3">Sign in to write a review</p>
            <a href="/login" className="btn-primary inline-block text-sm">Sign In</a>
          </div>
        )}
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-gray-100 pt-12">
          <h2 className="text-2xl font-bold tracking-tight mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ReviewForm({ productId, onReviewSubmitted }) {
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [hovered, setHovered] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return toast.error('Please write a comment');
    setLoading(true);
    try {
      const { data } = await createReview(productId, { rating, title, comment });
      toast.success('Review submitted!');
      setRating(5); setTitle(''); setComment('');
      onReviewSubmitted(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map(s => (
            <button key={s} type="button" onClick={() => setRating(s)} onMouseEnter={() => setHovered(s)} onMouseLeave={() => setHovered(0)} className="p-0.5 transition-transform hover:scale-110">
              <HiStar size={28} className={`transition-colors ${(hovered || rating) >= s ? 'text-amber-400' : 'text-gray-200'}`} />
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">Title (optional)</label>
        <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Summarize your review" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">Your Review</label>
        <textarea rows={4} value={comment} onChange={e => setComment(e.target.value)} placeholder="What did you like or dislike? How do you use this product?" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none text-sm resize-none" required />
      </div>
      <button type="submit" disabled={loading || !comment.trim()} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}
