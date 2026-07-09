import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
    window.dispatchEvent(new CustomEvent('auth-change', { detail: { userId: data.user?._id } }));
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await API.post('/auth/register', { name, email, password });
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
    window.dispatchEvent(new CustomEvent('auth-change', { detail: { userId: data.user?._id } }));
    return data;
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new CustomEvent('auth-change', { detail: { userId: null } }));
  };

  const updateProfile = async (updates) => {
    const { data } = await API.put('/auth/profile', updates);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const followStore = async (storeId) => {
    const { data } = await API.put(`/auth/follow/${storeId}`);
    const updated = { ...user, user: { ...user.user, following: data.following } };
    localStorage.setItem('user', JSON.stringify(updated));
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, followStore }}>
      {children}
    </AuthContext.Provider>
  );
};
