import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// ===== 商品 API =====

// 查詢所有商品
export const getAllProducts = () => {
  return api.get('/products')
}

// 查詢有庫存的商品
export const getAvailableProducts = () => {
  return api.get('/products/available')
}

// 新增商品
export const createProduct = (product) => {
  return api.post('/products', product)
}

// ===== 訂單 API =====

// 查詢所有訂單
export const getAllOrders = () => {
  return api.get('/orders')
}

// 查詢單一訂單
export const getOrderById = (orderId) => {
  return api.get(`/orders/${orderId}`)
}

// 建立訂單
export const createOrder = (order) => {
  return api.post('/orders', order)
}

export default api
