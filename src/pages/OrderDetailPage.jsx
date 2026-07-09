import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder } from '../api/endpoints';
import { HiOutlineCheckCircle, HiOutlineTruck, HiOutlineCube, HiOutlineClock, HiOutlineArrowLeft } from 'react-icons/hi';

const steps = [
  { key: 'pending', label: 'Order Placed', icon: HiOutlineClock },
  { key: 'confirmed', label: 'Confirmed', icon: HiOutlineCheckCircle },
  { key: 'processing', label: 'Processing', icon: HiOutlineCube },
  { key: 'shipped', label: 'Shipped', icon: HiOutlineTruck },
  { key: 'delivered', label: 'Delivered', icon: HiOutlineCheckCircle },
];

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder(id).then(({ data }) => setOrder(data)).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" /></div>;
  if (!order) return <div className="text-center py-20"><p className="text-gray-500">Order not found</p><Link to="/orders" className="btn-primary mt-4 inline-block">Back to Orders</Link></div>;

  const currentIdx = steps.findIndex(s => s.key === order.status);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/orders" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-6"><HiOutlineArrowLeft size={16} /> Back to Orders</Link>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Order #{order._id?.slice(-8).toUpperCase()}</h1>
          <p className="text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Status</p>
          <span className={`text-sm font-medium px-4 py-1.5 rounded-full capitalize inline-block ${order.status === 'delivered' ? 'bg-green-50 text-green-600' : order.status === 'cancelled' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>{order.status}</span>
        </div>
      </div>

      {order.status !== 'cancelled' && (
        <div className="bg-white rounded-2xl border p-6 md:p-8 mb-8">
          <div className="flex items-center justify-between">
            {steps.filter(s => s.key !== 'cancelled').map((step, i) => {
              const Icon = step.icon;
              const isActive = i <= currentIdx;
              const isDone = i < currentIdx;
              return (
                <div key={step.key} className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {isDone ? <HiOutlineCheckCircle size={22} /> : <Icon size={22} />}
                  </div>
                  <span className={`text-xs font-medium ${isActive ? 'text-black' : 'text-gray-400'}`}>{step.label}</span>
                  {order[step.key === 'delivered' ? 'deliveredAt' : step.key === 'shipped' ? 'updatedAt' : 'createdAt'] && (
                    <span className="text-[10px] text-gray-400 mt-0.5">{new Date(order[step.key === 'delivered' ? 'deliveredAt' : 'createdAt']).toLocaleDateString()}</span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="relative mt-2">
            <div className="absolute top-0 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 -translate-y-10">
              <div className="h-full bg-black transition-all duration-500" style={{ width: `${Math.min(100, (currentIdx / (steps.length - 2)) * 100)}%` }} />
            </div>
          </div>
        </div>
      )}

      {order.trackingNumber && (
        <div className="bg-gray-50 rounded-2xl p-6 mb-8 flex items-center gap-3">
          <HiOutlineTruck size={24} className="text-gray-600" />
          <div><p className="font-medium text-sm">Tracking Number</p><p className="text-lg font-bold tracking-wider">{order.trackingNumber}</p></div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border p-6">
            <h2 className="font-semibold mb-4">Items</h2>
            <div className="space-y-4">
              {order.items?.map((item, i) => (
                <div key={i} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl bg-gray-50" />
                  <div className="flex-1">
                    <Link to={`/product/${item.product?.slug || item._id}`} className="font-medium text-sm hover:text-gray-600">{item.name}</Link>
                    {item.size && <p className="text-xs text-gray-500">Size: {item.size}</p>}
                    {item.color && <p className="text-xs text-gray-500">Color: {item.color}</p>}
                    <p className="text-sm text-gray-500 mt-1">Qty: {item.qty} x ${(item.price ?? 0).toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${((item.price ?? 0) * item.qty).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="bg-white rounded-2xl border p-6 space-y-4">
            <h2 className="font-semibold">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>${order.subtotal?.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{order.shipping === 0 ? 'FREE' : `$${order.shipping?.toFixed(2)}`}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>${order.tax?.toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>${order.total?.toFixed(2)}</span></div>
            </div>
            <div className="pt-4 border-t">
              <h3 className="font-medium text-sm mb-2">Shipping Address</h3>
              <p className="text-sm text-gray-500">{order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}, {order.shippingAddress?.country}</p>
            </div>
            <div className="pt-4 border-t">
              <h3 className="font-medium text-sm mb-2">Payment</h3>
              <p className="text-sm text-gray-500 capitalize">{order.paymentMethod || 'Card'}</p>
              <p className={`text-sm font-medium mt-1 ${order.isPaid ? 'text-green-600' : 'text-amber-600'}`}>{order.isPaid ? `Paid ${order.paidAt ? new Date(order.paidAt).toLocaleDateString() : ''}` : 'Not paid'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
