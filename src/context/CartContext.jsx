import { createContext, useContext, useReducer, useEffect, useState } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

const loadCart = (userId) => {
  try {
    const key = userId ? `cart_${userId}` : 'cart_guest';
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch { return []; }
};

const saveCart = (userId, items) => {
  const key = userId ? `cart_${userId}` : 'cart_guest';
  localStorage.setItem(key, JSON.stringify(items));
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'LOAD': return action.payload;
    case 'ADD': {
      const item = action.payload;
      const exist = state.find(i => i._id === item._id && i.size === item.size && i.color === item.color);
      if (exist) return state.map(i => i._id === exist._id && i.size === exist.size && i.color === exist.color ? { ...i, qty: i.qty + (item.qty || 1) } : i);
      return [...state, { ...item, qty: item.qty || 1 }];
    }
    case 'REMOVE': return state.filter(i => !(i._id === action.payload._id && i.size === action.payload.size && i.color === action.payload.color));
    case 'UPDATE_QTY': return state.map((i, idx) => idx === action.payload.index ? { ...i, qty: action.payload.qty } : i);
    case 'CLEAR': return [];
    default: return state;
  }
};

export const CartProvider = ({ children }) => {
  const [items, dispatch] = useReducer(reducer, []);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const loadUserCart = () => {
      try {
        const u = JSON.parse(localStorage.getItem('user') || 'null');
        const uid = u?.user?._id || u?.user?.id || null;
        setUserId(uid);
        dispatch({ type: 'LOAD', payload: loadCart(uid) });
      } catch {
        dispatch({ type: 'LOAD', payload: loadCart(null) });
      }
    };
    loadUserCart();
    window.addEventListener('auth-change', loadUserCart);
    return () => window.removeEventListener('auth-change', loadUserCart);
  }, []);

  useEffect(() => { saveCart(userId, items); }, [items, userId]);

  const switchUser = (newUserId) => {
    setUserId(newUserId);
    dispatch({ type: 'LOAD', payload: loadCart(newUserId) });
  };

  const addItem = (product, qty = 1, size = '', color = '') =>
    dispatch({ type: 'ADD', payload: { ...product, _id: product._id || product.id, size, color, qty, image: product.images?.[0] || product.image } });

  const removeItem = (id, size = '', color = '') => dispatch({ type: 'REMOVE', payload: { _id: id, size, color } });

  const updateQty = (id, qty, size = '', color = '') => {
    const idx = items.findIndex(i => i._id === id && i.size === size && i.color === color);
    if (idx !== -1) dispatch({ type: 'UPDATE_QTY', payload: { index: idx, qty } });
  };

  const clearCart = () => dispatch({ type: 'CLEAR' });

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, subtotal, itemCount, switchUser }}>
      {children}
    </CartContext.Provider>
  );
};
