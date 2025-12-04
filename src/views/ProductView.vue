<template>
  <div class="products">
    <h2>商品管理</h2>

    <!-- 新增商品表單 -->
    <div class="card">
      <h3 class="card-title">新增商品</h3>
      
      <div v-if="message" :class="['alert', message.type === 'success' ? 'alert-success' : 'alert-error']">
        {{ message.text }}
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="form-row">
          <div class="form-group">
            <label>商品編號</label>
            <input v-model="form.productId" type="text" placeholder="例如: P004" required>
          </div>
          <div class="form-group">
            <label>商品名稱</label>
            <input v-model="form.productName" type="text" placeholder="輸入商品名稱" required>
          </div>
          <div class="form-group">
            <label>售價</label>
            <input v-model.number="form.price" type="number" min="0" placeholder="輸入售價" required>
          </div>
          <div class="form-group">
            <label>庫存</label>
            <input v-model.number="form.quantity" type="number" min="0" placeholder="輸入庫存數量" required>
          </div>
        </div>
        <button type="submit" class="btn btn-success">新增商品</button>
      </form>
    </div>

    <!-- 商品列表 -->
    <div class="card">
      <h3 class="card-title">商品列表</h3>
      
      <table v-if="products.length > 0">
        <thead>
          <tr>
            <th>商品編號</th>
            <th>商品名稱</th>
            <th>售價</th>
            <th>庫存</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.productId">
            <td>{{ product.productId }}</td>
            <td>{{ product.productName }}</td>
            <td>NT$ {{ product.price.toLocaleString() }}</td>
            <td>{{ product.quantity }}</td>
          </tr>
        </tbody>
      </table>
      
      <p v-else class="no-data">目前沒有商品資料</p>
    </div>
  </div>
</template>

<script>
import { getAllProducts, createProduct } from '@/api'

export default {
  name: 'ProductView',
  data() {
    return {
      products: [],
      form: {
        productId: '',
        productName: '',
        price: null,
        quantity: null
      },
      message: null
    }
  },
  mounted() {
    this.loadProducts()
  },
  methods: {
    async loadProducts() {
      try {
        const response = await getAllProducts()
        if (response.data.success) {
          this.products = response.data.data
        }
      } catch (error) {
        console.error('載入商品失敗:', error)
      }
    },
    async handleSubmit() {
      try {
        const response = await createProduct(this.form)
        if (response.data.success) {
          this.message = { type: 'success', text: '商品新增成功！' }
          this.resetForm()
          this.loadProducts()
        } else {
          this.message = { type: 'error', text: response.data.message }
        }
      } catch (error) {
        this.message = { type: 'error', text: '新增失敗，請檢查資料' }
      }
      
      // 3秒後清除訊息
      setTimeout(() => { this.message = null }, 3000)
    },
    resetForm() {
      this.form = {
        productId: '',
        productName: '',
        price: null,
        quantity: null
      }
    }
  }
}
</script>

<style scoped>
h2 {
  margin-bottom: 20px;
  color: #333;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-bottom: 15px;
}

.no-data {
  text-align: center;
  color: #666;
  padding: 20px;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
