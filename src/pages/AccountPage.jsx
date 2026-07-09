import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineShoppingBag, HiOutlineHeart, HiOutlineClipboardList, HiOutlineLogout } from 'react-icons/hi';

export default function AccountPage() {
  const { user, updateProfile, logout } = useAuth();
  const [name, setName] = useState(user?.user?.name || '');
  const [email, setEmail] = useState(user?.user?.email || '');
  const [phone, setPhone] = useState(user?.user?.phone || '');
  const [address, setAddress] = useState(user?.user?.address || { street: '', city: '', state: '', zip: '', country: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({ name, email, phone, address });
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const menu = [
    { icon: HiOutlineUser, label: 'My Profile', active: true },
    { icon: HiOutlineClipboardList, label: 'My Orders', link: '/orders' },
    { icon: HiOutlineHeart, label: 'Wishlist', link: '/wishlist' },
    ...(user?.user?.role === 'seller' || user?.user?.role === 'admin' ? [{ icon: HiOutlineShoppingBag, label: 'Seller Dashboard', link: '/seller' }] : []),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:w-64 shrink-0">
          <div className="bg-white rounded-2xl border p-6 space-y-1">
            {menu.map((item, i) => (
              item.link ? (
                <Link key={i} to={item.link} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-gray-50 transition-colors">
                  <item.icon size={18} /> {item.label}
                </Link>
              ) : (
                <span key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm bg-gray-100 font-medium">
                  <item.icon size={18} /> {item.label}
                </span>
              )
            ))}
            <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-600 hover:bg-red-50 w-full transition-colors">
              <HiOutlineLogout size={18} /> Sign Out
            </button>
          </div>
        </div>
        <div className="flex-1">
          <div className="bg-white rounded-2xl border p-6 md:p-8">
            <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Full Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Phone</label>
                  <input type="text" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-4">Shipping Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <input type="text" placeholder="Street Address" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none" />
                  </div>
                  <input type="text" placeholder="City" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none" />
                  <input type="text" placeholder="State" value={address.state} onChange={e => setAddress({...address, state: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none" />
                  <input type="text" placeholder="ZIP Code" value={address.zip} onChange={e => setAddress({...address, zip: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none" />
                  <input type="text" placeholder="Country" value={address.country} onChange={e => setAddress({...address, country: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary">{loading ? 'Saving...' : 'Save Changes'}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
