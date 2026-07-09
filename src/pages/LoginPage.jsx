import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>
            <p className="text-gray-500">Sign in to your account</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors" placeholder="••••••••" required />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded" /> Remember me</label>
              <span className="text-gray-500 cursor-pointer hover:text-black">Forgot password?</span>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base">{loading ? 'Signing in...' : 'Sign In'}</button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-8">Don't have an account? <Link to="/register" className="text-black font-medium underline">Create one</Link></p>
          <div className="mt-6 flex gap-3">
            <button className="flex-1 py-2.5 border rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">Google</button>
            <button className="flex-1 py-2.5 border rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">Apple</button>
          </div>
        </div>
      </div>
      <div className="hidden lg:block flex-1 bg-gradient-to-br from-gray-900 to-gray-700 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <div className="text-white text-center">
            <h2 className="text-5xl font-black mb-4">ShopHUB</h2>
            <p className="text-xl text-gray-300">Discover amazing products at unbeatable prices. Join thousands of happy shoppers.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
