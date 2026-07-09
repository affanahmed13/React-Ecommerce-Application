import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../api/endpoints';
import { HiOutlineClock, HiOutlineCheckCircle, HiOutlineTruck, HiOutlineXCircle, HiOutlineCube } from 'react-icons/hi';

const statusIcon = {
  pending: HiOutlineClock, confirmed: HiOutlineCube, processing: HiOutlineCube,
  shipped: HiOutlineTruck, delivered: HiOutlineCheckCircle, cancelled: HiOutlineXCircle,
};
const statusColor = {
  pending: 'text-amber-500 bg-amber-50', confirmed: 'text-blue-500 bg-blue-50',
  processing: 'text-indigo-500 bg-indigo-50', shipped: 'text-purple-500 bg-purple-50',
  delivered: 'text-green-500 bg-green-50', cancelled: 'text-red-500 bg-red-50',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders().then(({ data }) => setOrders(data.orders || data.data || data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center py-20">
          <HiOutlineCube size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold mb-2">No orders yet</h2>
          <p className="text-gray-500 mb-6">Start shopping to see your orders here</p>
          <Link to="/shop" className="btn-primary inline-block">Browse Products</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const Icon = statusIcon[order.status] || HiOutlineCube;
            return (
              <Link key={order._id} to={`/order/${order._id}`} className="block bg-white rounded-2xl border hover:shadow-lg transition-all p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${statusColor[order.status] || 'text-gray-500 bg-gray-50'}`}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <p className="font-semibold">Order #{order._id.slice(-8).toUpperCase()}</p>
                      <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      <p className="text-sm text-gray-500 mt-1">{order.items?.length} item(s) &bull; ${order.total?.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium px-3 py-1.5 rounded-full capitalize ${statusColor[order.status]}`}>{order.status}</span>
                    <span className="text-sm text-gray-400">&rarr;</span>
                  </div>
                </div>
                {order.items && (
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    {order.items.slice(0, 4).map((item, i) => (
                      <img key={i} src={item.image} alt="" className="w-12 h-12 object-cover rounded-lg bg-gray-50" />
                    ))}
                    {order.items.length > 4 && <span className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-medium">+{order.items.length - 4}</span>}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
