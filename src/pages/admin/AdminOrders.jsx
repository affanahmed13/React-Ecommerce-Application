import { useState, useEffect } from 'react';
import { getAllOrders, updateOrderStatus } from '../../api/endpoints';
import { HiOutlineSearch, HiOutlineTruck } from 'react-icons/hi';
import toast from 'react-hot-toast';

const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [trackingInputs, setTrackingInputs] = useState({});

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const { data } = await getAllOrders();
      setOrders(data.orders || data);
    } catch {
      toast.error('Failed to load orders');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setLoading(true);
    try {
      await updateOrderStatus(orderId, { status: newStatus });
      toast.success('Order status updated');
      loadOrders();
    } catch {
      toast.error('Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  const handleTrackingBlur = async (orderId) => {
    const tracking = trackingInputs[orderId];
    if (!tracking) return;
    try {
      await updateOrderStatus(orderId, { trackingNumber: tracking });
      toast.success('Tracking number updated');
      loadOrders();
    } catch {
      toast.error('Failed to update tracking');
    }
  };

  const filtered = orders.filter(
    (o) =>
      o._id?.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (d) => {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const statusStyle = (status) => {
    const map = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-teal-100 text-teal-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-indigo-100 text-indigo-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return map[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
        <span className="text-sm text-gray-500">{orders.length} total orders</span>
      </div>

      <div className="relative mb-6 max-w-md">
        <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
        <input
          type="text"
          placeholder="Search orders by ID or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-3 px-4 font-medium text-gray-500">Order ID</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Customer</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Date</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Total</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Tracking</th>
                <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-800 font-mono text-xs">
                    #{order._id.slice(-8).toUpperCase()}
                  </td>
                  <td className="py-3 px-4 text-gray-600">{order.user?.name || '—'}</td>
                  <td className="py-3 px-4 text-gray-600">{formatDate(order.createdAt)}</td>
                  <td className="py-3 px-4 text-gray-800 font-medium">${order.total?.toFixed(2) || '0.00'}</td>
                  <td className="py-3 px-4">
                    <select
                      value={order.status || ''}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      disabled={loading}
                      className={`text-xs font-medium rounded-lg px-2.5 py-1 border-0 cursor-pointer focus:ring-2 focus:ring-emerald-500 ${statusStyle(order.status)}`}
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <HiOutlineTruck className="text-gray-400 shrink-0" />
                      <input
                        type="text"
                        placeholder="Add tracking..."
                        value={trackingInputs[order._id] ?? order.trackingNumber ?? ''}
                        onChange={(e) =>
                          setTrackingInputs((prev) => ({ ...prev, [order._id]: e.target.value }))
                        }
                        onBlur={() => handleTrackingBlur(order._id)}
                        className="w-28 px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-xs text-gray-400">
                      {order.paymentMethod || '—'}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
