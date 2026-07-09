import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../api/endpoints';
import toast from 'react-hot-toast';
import { HiOutlineCreditCard, HiOutlineShieldCheck } from 'react-icons/hi';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return toast.error('Your cart is empty');

    setLoading(true);
    try {
      const { data } = await createOrder({
        items: items.map((i) => ({
          product: i._id,
          name: i.name, price: i.price, qty: i.qty,
          size: i.size, color: i.color, image: i.image,
        })),
        shippingAddress: form,
        paymentMethod,
        subtotal, shipping, tax, total,
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/order/${data._id || data.id}`);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <HiOutlineShieldCheck size={80} className="text-gray-200 mb-6" />
        <h2 className="text-2xl font-bold mb-2">Please sign in to checkout</h2>
        <p className="text-gray-500 mb-8">You need to be logged in to place an order</p>
        <Link to="/login" className="btn-primary">Sign In</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Add some items before checking out</p>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit}>
            <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
              <h2 className="font-bold text-lg mb-4">Shipping Address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">First Name</label>
                  <input
                    name="firstName" value={form.firstName} onChange={handleChange} required
                    className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Last Name</label>
                  <input
                    name="lastName" value={form.lastName} onChange={handleChange} required
                    className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black transition-colors"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium mb-1 block">Street Address</label>
                <input
                  name="street" value={form.street} onChange={handleChange} required
                  className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black transition-colors"
                />
              </div>
              <div className="grid sm:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">City</label>
                  <input
                    name="city" value={form.city} onChange={handleChange} required
                    className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">State</label>
                  <input
                    name="state" value={form.state} onChange={handleChange} required
                    className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">ZIP Code</label>
                  <input
                    name="zip" value={form.zip} onChange={handleChange} required
                    className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black transition-colors"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium mb-1 block">Country</label>
                <input
                  name="country" value={form.country} onChange={handleChange} required
                  className="w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black transition-colors"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
              <h2 className="font-bold text-lg mb-4">Payment Method</h2>
              <div className="space-y-3">
                <label
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    paymentMethod === 'credit_card'
                      ? 'border-black bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio" name="payment" value="credit_card"
                    checked={paymentMethod === 'credit_card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-black"
                  />
                  <HiOutlineCreditCard size={20} />
                  <span className="text-sm font-medium">Credit Card</span>
                </label>
                <label
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    paymentMethod === 'paypal'
                      ? 'border-black bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio" name="payment" value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-black"
                  />
                  <span className="text-sm font-medium">PayPal</span>
                </label>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full text-center block">
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-100 p-6 sticky top-28">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={`${item._id}-${item.size}-${item.color}`} className="flex gap-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-gray-50 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    {(item.size || item.color) && (
                      <p className="text-xs text-gray-500">
                        {item.size && `Size: ${item.size}`}{item.size && item.color && ' | '}{item.color && `Color: ${item.color}`}
                      </p>
                    )}
                    <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                    <p className="text-sm font-semibold mt-0.5">${((item.price ?? 0) * item.qty).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <hr className="border-gray-100" />
            <div className="space-y-3 text-sm mt-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Tax (10%)</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <hr className="border-gray-100" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
