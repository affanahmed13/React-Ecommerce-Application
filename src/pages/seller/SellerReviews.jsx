import { useState, useEffect } from 'react';
import { HiOutlineStar, HiOutlineChatAlt2, HiOutlineReply } from 'react-icons/hi';
import { getMyStoreReviews, replyToStoreReview } from '../../api/endpoints';
import toast from 'react-hot-toast';

function StarRating({ rating, size = 14 }) {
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

export default function SellerReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState({});
  const [submitting, setSubmitting] = useState(null);

  useEffect(() => {
    getMyStoreReviews().then(({ data }) => setReviews(data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleReply = async (reviewId) => {
    if (!replyText[reviewId]?.trim()) return;
    setSubmitting(reviewId);
    try {
      const { data } = await replyToStoreReview(reviewId, { text: replyText[reviewId] });
      setReviews(reviews.map(r => r._id === reviewId ? { ...r, reply: data.reply } : r));
      setReplyText({ ...replyText, [reviewId]: '' });
      toast.success('Reply sent!');
    } catch (err) {
      toast.error('Failed to reply');
    } finally {
      setSubmitting(null);
    }
  };

  const avgRating = reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const ratingDist = [5, 4, 3, 2, 1].map(r => ({ rating: r, count: reviews.filter(rev => rev.rating === r).length }));

  if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-8">
      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
          <p className="text-4xl font-bold text-gray-800">{avgRating.toFixed(1)}</p>
          <StarRating rating={Math.round(avgRating)} size={20} />
          <p className="text-sm text-gray-500 mt-2">{reviews.length} reviews</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 md:col-span-2">
          <h3 className="font-semibold text-sm text-gray-600 mb-3">Rating Distribution</h3>
          {ratingDist.map(({ rating, count }) => (
            <div key={rating} className="flex items-center gap-2 mb-1.5">
              <span className="text-xs w-3 text-gray-500">{rating}</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${reviews.length ? (count / reviews.length) * 100 : 0}%` }} />
              </div>
              <span className="text-xs text-gray-400 w-6 text-right">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div>
        <h3 className="text-lg font-semibold mb-4">All Reviews</h3>
        {reviews.length === 0 ? (
          <p className="text-gray-400 text-center py-8 bg-white rounded-2xl border">No reviews yet</p>
        ) : (
          <div className="space-y-4">
            {reviews.map(r => (
              <div key={r._id} className="bg-white rounded-2xl border p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-600">
                      {r.user?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{r.user?.name}</p>
                      <div className="flex items-center gap-2">
                        <StarRating rating={r.rating} />
                        <span className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  {r.product && (
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <HiOutlineChatAlt2 size={14} />
                      <span>Product: {r.product.name}</span>
                    </div>
                  )}
                </div>
                {r.title && <p className="font-medium text-sm mt-3">{r.title}</p>}
                {r.comment && <p className="text-sm text-gray-600 mt-1">{r.comment}</p>}

                {/* Reply Section */}
                {r.reply?.text ? (
                  <div className="mt-3 ml-4 bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                    <p className="text-xs font-medium text-emerald-600 mb-1">Your Reply</p>
                    <p className="text-sm text-gray-700">{r.reply.text}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{new Date(r.reply.repliedAt).toLocaleDateString()}</p>
                  </div>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      placeholder="Write a reply..."
                      value={replyText[r._id] || ''}
                      onChange={e => setReplyText({ ...replyText, [r._id]: e.target.value })}
                      className="flex-1 px-3 py-2 border rounded-lg text-sm"
                      onKeyDown={e => e.key === 'Enter' && handleReply(r._id)}
                    />
                    <button
                      onClick={() => handleReply(r._id)}
                      disabled={submitting === r._id}
                      className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50"
                    >
                      <HiOutlineReply size={14} />
                      {submitting === r._id ? 'Sending...' : 'Reply'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
