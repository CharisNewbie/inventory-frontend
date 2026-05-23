import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

export default {
  // Categories
  getCategories() { return apiClient.get('/categories') },
  getCategory(id) { return apiClient.get(`/categories/${id}`) },
  createCategory(data) { return apiClient.post('/categories', data) },
  updateCategory(id, data) { return apiClient.put(`/categories/${id}`, data) },
  deleteCategory(id) { return apiClient.delete(`/categories/${id}`) },

  // Products
  getProducts() { return apiClient.get('/products') },
  getProduct(id) { return apiClient.get(`/products/${id}`) },
  createProduct(data) { return apiClient.post('/products', data) },
  updateProduct(id, data) { return apiClient.put(`/products/${id}`, data) },
  deleteProduct(id) { return apiClient.delete(`/products/${id}`) },

  // Transactions
  getTransactions() { return apiClient.get('/transactions') },
  getTransaction(id) { return apiClient.get(`/transactions/${id}`) },
  createTransaction(data) { return apiClient.post('/transactions', data) },
  deleteTransaction(id) { return apiClient.delete(`/transactions/${id}`) },

  // Dashboard stats
  getDashboard() { return apiClient.get('/dashboard') }
}