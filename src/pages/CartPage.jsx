import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { HiOutlineTrash, HiOutlineMinus, HiOutlinePlus, HiOutlineArrowLeft, HiOutlineShoppingBag } from 'react-icons/hi';

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart, subtotal } = useCart();
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <HiOutlineShoppingBag size={80} className="text-gray-200 mb-6" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet</p>
        <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
          <HiOutlineArrowLeft size={18} /> Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-gray-500 mt-1">{items.reduce((s, i) => s + i.qty, 0)} item{items.reduce((s, i) => s + i.qty, 0) !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors">
          Clear Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={`${item._id}-${item.size}-${item.color}`} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg bg-gray-50 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <Link to={item.slug ? `/product/${item.slug}` : '#'} className="font-medium text-sm hover:text-gray-600 transition-colors truncate block">
                  {item.name}
                </Link>
                {(item.size || item.color) && (
                  <p className="text-xs text-gray-500 mt-1">
                    {item.size && `Size: ${item.size}`}{item.size && item.color && ' | '}{item.color && `Color: ${item.color}`}
                  </p>
                )}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => item.qty > 1 && updateQty(item._id, item.qty - 1)}
                      className="p-2 hover:bg-gray-50 transition-colors disabled:opacity-30"
                      disabled={item.qty <= 1}
                    >
                      <HiOutlineMinus size={16} />
                    </button>
                    <span className="px-4 text-sm font-medium min-w-[2rem] text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item._id, item.qty + 1)} className="p-2 hover:bg-gray-50 transition-colors">
                      <HiOutlinePlus size={16} />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-semibold">${((item.price ?? 0) * item.qty).toFixed(2)}</p>
                    <button onClick={() => removeItem(item._id, item.size, item.color)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                      <HiOutlineTrash size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-100 p-6 sticky top-28">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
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
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Coupon code"
                className="flex-1 border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black transition-colors"
              />
              <button className="btn-outline text-sm !px-4 !py-2.5">Apply</button>
            </div>
            <Link to="/checkout" className="btn-primary w-full text-center block mt-4">
              Proceed to Checkout
            </Link>
            <Link to="/shop" className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-black mt-4 transition-colors">
              <HiOutlineArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
