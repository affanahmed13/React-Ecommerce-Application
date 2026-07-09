import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduct, getCategories } from '../../api/endpoints';
import toast from 'react-hot-toast';
import { HiOutlineArrowLeft } from 'react-icons/hi';

const SellerCreateProduct = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingCategories, setFetchingCategories] = useState(true);

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    comparePrice: '',
    category: '',
    countInStock: '',
    images: '',
    features: '',
    sizes: '',
    colors: '',
    isFeatured: false,
    isNew: false,
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await getCategories();
        setCategories(data.categories || data.data || data);
      } catch (err) {
        toast.error('Failed to load categories');
      } finally {
        setFetchingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.category || !form.countInStock) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        comparePrice: form.comparePrice ? Number(form.comparePrice) : undefined,
        category: form.category,
        countInStock: Number(form.countInStock),
        images: form.images
          ? form.images.split(',').map((url) => url.trim()).filter(Boolean)
          : [],
        features: form.features
          ? form.features.split(',').map((f) => f.trim()).filter(Boolean)
          : [],
        sizes: form.sizes
          ? form.sizes.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
        colors: form.colors
          ? form.colors.split(',').map((c) => c.trim()).filter(Boolean)
          : [],
        isFeatured: form.isFeatured,
        isNew: form.isNew,
      };

      await createProduct(payload);
      toast.success('Product created successfully');
      navigate('/seller/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all';
  const labelClasses = 'block text-sm font-medium text-gray-700 mb-1.5';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/seller/products')}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <HiOutlineArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Create Product</h2>
          <p className="text-sm text-gray-500 mt-0.5">Add a new product to your store</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
        {/* Name */}
        <div>
          <label className={labelClasses}>Product Name *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Wireless Bluetooth Headphones"
            className={inputClasses}
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className={labelClasses}>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            placeholder="Describe your product..."
            className={inputClasses + ' resize-none'}
          />
        </div>

        {/* Price & Compare Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClasses}>Price *</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={inputClasses}
              required
            />
          </div>
          <div>
            <label className={labelClasses}>Compare Price</label>
            <input
              type="number"
              name="comparePrice"
              value={form.comparePrice}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={inputClasses}
            />
          </div>
        </div>

        {/* Category & Stock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClasses}>Category *</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={inputClasses}
              required
            >
              <option value="">{fetchingCategories ? 'Loading...' : 'Select category'}</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClasses}>Stock Quantity *</label>
            <input
              type="number"
              name="countInStock"
              value={form.countInStock}
              onChange={handleChange}
              placeholder="0"
              min="0"
              className={inputClasses}
              required
            />
          </div>
        </div>

        {/* Images */}
        <div>
          <label className={labelClasses}>Image URLs</label>
          <input
            type="text"
            name="images"
            value={form.images}
            onChange={handleChange}
            placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
            className={inputClasses}
          />
          <p className="text-xs text-gray-400 mt-1">Comma-separated URLs</p>
        </div>

        {/* Features */}
        <div>
          <label className={labelClasses}>Features</label>
          <input
            type="text"
            name="features"
            value={form.features}
            onChange={handleChange}
            placeholder="Noise cancelling, Bluetooth 5.0, 30hr battery"
            className={inputClasses}
          />
          <p className="text-xs text-gray-400 mt-1">Comma-separated features</p>
        </div>

        {/* Sizes & Colors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClasses}>Sizes</label>
            <input
              type="text"
              name="sizes"
              value={form.sizes}
              onChange={handleChange}
              placeholder="S, M, L, XL"
              className={inputClasses}
            />
          </div>
          <div>
            <label className={labelClasses}>Colors</label>
            <input
              type="text"
              name="colors"
              value={form.colors}
              onChange={handleChange}
              placeholder="Red, Blue, Black"
              className={inputClasses}
            />
          </div>
        </div>

        {/* Checkboxes */}
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="isFeatured"
              checked={form.isFeatured}
              onChange={handleChange}
              className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm font-medium text-gray-700">Featured Product</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="isNew"
              checked={form.isNew}
              onChange={handleChange}
              className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm font-medium text-gray-700">New Arrival</span>
          </label>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating...' : 'Create Product'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/seller/products')}
            className="px-8 py-3 rounded-xl font-medium text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default SellerCreateProduct;
