import API from './axios';

export const getProducts = (params) => API.get('/products', { params });
export const getProduct = (slug) => API.get(`/products/${slug}`);
export const getFeatured = () => API.get('/products/featured');
export const getNewArrivals = () => API.get('/products/new-arrivals');
export const getCategories = () => API.get('/categories');
export const createProduct = (data) => API.post('/products', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const createCategory = (data) => API.post('/categories', data);
export const updateCategory = (id, data) => API.put(`/categories/${id}`, data);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);
export const createOrder = (data) => API.post('/orders', data);
export const getMyOrders = () => API.get('/orders/mine');
export const getOrder = (id) => API.get(`/orders/${id}`);
export const getAllOrders = () => API.get('/orders/all');
export const updateOrderStatus = (id, data) => API.put(`/orders/${id}/status`, data);
export const getReviews = (pid) => API.get(`/reviews/${pid}`);
export const createReview = (pid, data) => API.post(`/reviews/${pid}`, data);
export const getStores = () => API.get('/stores');
export const getStore = (slug) => API.get(`/stores/${slug}`);
export const createStore = (data) => API.post('/stores', data);
export const updateStore = (id, data) => API.put(`/stores/${id}`, data);
export const getMyStore = () => API.get('/stores/mine');
export const followStore = (id) => API.post(`/stores/${id}/follow`);
export const getAllStores = () => API.get('/stores/all');
export const getUsers = (params) => API.get('/auth/users', { params });

// Store Reviews
export const getStoreReviews = (storeId) => API.get(`/store-reviews/${storeId}`);
export const createStoreReview = (storeId, data) => API.post(`/store-reviews/${storeId}`, data);
export const getMyStoreReviews = () => API.get('/store-reviews/seller/mine');
export const replyToStoreReview = (reviewId, data) => API.post(`/store-reviews/reply/${reviewId}`, data);
export const deleteStoreReview = (id) => API.delete(`/store-reviews/${id}`);

// Promos
export const getPromos = () => API.get('/promos');
export const getAllPromos = () => API.get('/promos/all');
export const createPromo = (data) => API.post('/promos', data);
export const updatePromo = (id, data) => API.put(`/promos/${id}`, data);
export const deletePromo = (id) => API.delete(`/promos/${id}`);

// Stats
export const getAdminStats = () => API.get('/stats/admin');
export const getSellerStats = () => API.get('/stats/seller');
