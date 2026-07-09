import { useState, useEffect } from 'react';
import { getAllStores, updateStore } from '../../api/endpoints';
import { HiOutlineSearch, HiOutlineOfficeBuilding, HiStar } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      const { data } = await getAllStores();
      setStores(data.stores || data);
    } catch {
      toast.error('Failed to load stores');
    }
  };

  const toggleStatus = async (store) => {
    setLoading(true);
    try {
      const newActive = store.isActive === true ? false : true;
      await updateStore(store._id, { isActive: newActive });
      toast.success(`Store ${newActive ? 'activated' : 'deactivated'}`);
      loadStores();
    } catch {
      toast.error('Failed to update store status');
    } finally {
      setLoading(false);
    }
  };

  const filtered = stores.filter(
    (s) => s.name?.toLowerCase().includes(search.toLowerCase())
  );

  const renderStars = (rating) => {
    const stars = [];
    const rounded = Math.round(rating || 0);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <HiStar
          key={i}
          className={`w-4 h-4 ${i <= rounded ? 'text-yellow-400' : 'text-gray-200'}`}
        />
      );
    }
    return <div className="flex items-center gap-0.5">{stars}</div>;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Stores</h1>
        <span className="text-sm text-gray-500">{stores.length} total stores</span>
      </div>

      <div className="relative mb-6 max-w-md">
        <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
        <input
          type="text"
          placeholder="Search stores by name..."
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
                <th className="text-left py-3 px-4 font-medium text-gray-500">Logo</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Store Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Owner</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Rating</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Followers</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                <th className="text-right py-3 px-4 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((store) => (
                <tr key={store._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <img
                      src={store.logo || 'https://via.placeholder.com/40'}
                      alt={store.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-800">{store.name}</td>
                  <td className="py-3 px-4 text-gray-600">{store.owner?.name || '—'}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      {renderStars(store.rating)}
                      <span className="text-xs text-gray-500 ml-1">
                        {store.rating?.toFixed(1) || '0.0'}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {store.followers?.length ?? store.followersCount ?? 0}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                      store.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {store.isActive ? 'active' : 'inactive'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => toggleStatus(store)}
                      disabled={loading}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                        store.isActive
                          ? 'text-red-600 hover:bg-red-50'
                          : 'text-green-600 hover:bg-green-50'
                      }`}
                    >
                      {store.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <HiOutlineOfficeBuilding className="mx-auto text-4xl text-gray-300 mb-3" />
                    <p className="text-gray-400 text-sm">No stores found</p>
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
