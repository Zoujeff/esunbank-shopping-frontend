<template>
  <div class="orders">
    <h2>建立訂單</h2>

    <div v-if="message" :class="['alert', message.type === 'success' ? 'alert-success' : 'alert-error']">
      {{ message.text }}
    </div>

    <!-- 商品選購區 -->
    <div class="card">
      <h3 class="card-title">選購商品（庫存大於零）</h3>
      
      <table v-if="availableProducts.length > 0">
        <thead>
          <tr>
            <th>選擇</th>
            <th>商品編號</th>
            <th>商品名稱</th>
            <th>售價</th>
            <th>庫存</th>
            <th>購買數量</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in availableProducts" :key="product.productId">
            <td>
              <input 
                type="checkbox" 
                v-model="product.selected"
                @change="updateCart"
              >
            </td>
            <td>{{ product.productId }}</td>
            <td>{{ product.productName }}</td>
            <td>NT$ {{ product.price.toLocaleString() }}</td>
            <td>{{ product.quantity }}</td>
            <td>
              <input 
                type="number" 
                v-model.number="product.buyQuantity"
                :min="1"
                :max="product.quantity"
                :disabled="!product.selected"
                @change="updateCart"
                style="width: 80px; padding: 5px;"
              >
            </td>
          </tr>
        </tbody>
      </table>
      
      <p v-else class="no-data">目前沒有可購買的商品</p>
    </div>

    <!-- 購物車 -->
    <div class="card" v-if="cart.length > 0">
      <h3 class="card-title">購物車</h3>
      
      <table>
        <thead>
          <tr>
            <th>商品名稱</th>
            <th>單價</th>
            <th>數量</th>
            <th>小計</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cart" :key="item.productId">
            <td>{{ item.productName }}</td>
            <td>NT$ {{ item.price.toLocaleString() }}</td>
            <td>{{ item.buyQuantity }}</td>
            <td>NT$ {{ (item.price * item.buyQuantity).toLocaleString() }}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="text-align: right; font-weight: bold;">訂單總金額：</td>
            <td style="font-weight: bold; color: #dc3545;">NT$ {{ totalPrice.toLocaleString() }}</td>
          </tr>
        </tfoot>
      </table>

      <!-- 會員編號輸入 -->
      <div class="form-group" style="margin-top: 20px; max-width: 300px;">
        <label>會員編號</label>
        <input v-model.number="memberId" type="number" placeholder="輸入會員編號" required>
      </div>

      <button @click="submitOrder" class="btn btn-success" style="margin-top: 15px;">
        確認訂單
      </button>
    </div>

    <!-- 訂單成功顯示 -->
    <div class="card" v-if="orderResult">
      <h3 class="card-title">✅ 訂單建立成功</h3>
      <p><strong>訂單編號：</strong>{{ orderResult.orderId }}</p>
      <p><strong>訂單金額：</strong>NT$ {{ orderResult.totalPrice.toLocaleString() }}</p>
      <p><strong>付款狀態：</strong>{{ orderResult.payStatus === 0 ? '未付款' : '已付款' }}</p>
    </div>
  </div>
</template>

<script>
import { getAvailableProducts, createOrder } from '@/api'

export default {
  name: 'OrderView',
  data() {
    return {
      availableProducts: [],
      cart: [],
      memberId: null,
      message: null,
      orderResult: null
    }
  },
  computed: {
    totalPrice() {
      return this.cart.reduce((sum, item) => sum + (item.price * item.buyQuantity), 0)
    }
  },
  mounted() {
    this.loadProducts()
  },
  methods: {
    async loadProducts() {
      try {
        const response = await getAvailableProducts()
        if (response.data.success) {
          // 為每個商品加上選擇和購買數量屬性
          this.availableProducts = response.data.data.map(product => ({
            ...product,
            selected: false,
            buyQuantity: 1
          }))
        }
      } catch (error) {
        console.error('載入商品失敗:', error)
      }
    },
    updateCart() {
      this.cart = this.availableProducts.filter(p => p.selected && p.buyQuantity > 0)
    },
    async submitOrder() {
      if (!this.memberId) {
        this.message = { type: 'error', text: '請輸入會員編號' }
        setTimeout(() => { this.message = null }, 3000)
        return
      }

      // 檢查購買數量是否超過庫存
      for (const item of this.cart) {
        if (item.buyQuantity > item.quantity) {
          this.message = { type: 'error', text: `${item.productName} 購買數量超過庫存` }
          setTimeout(() => { this.message = null }, 3000)
          return
        }
      }

      const orderData = {
        memberId: this.memberId,
        items: this.cart.map(item => ({
          productId: item.productId,
          quantity: item.buyQuantity
        }))
      }

      try {
        const response = await createOrder(orderData)
        if (response.data.success) {
          this.orderResult = response.data.data
          this.message = { type: 'success', text: '訂單建立成功！' }
          this.cart = []
          this.memberId = null
          this.loadProducts() // 重新載入商品（更新庫存）
        } else {
          this.message = { type: 'error', text: response.data.message }
        }
      } catch (error) {
        this.message = { type: 'error', text: '訂單建立失敗' }
      }
      
      setTimeout(() => { this.message = null }, 5000)
    }
  }
}
</script>

<style scoped>
h2 {
  margin-bottom: 20px;
  color: #333;
}

.no-data {
  text-align: center;
  color: #666;
  padding: 20px;
}

tfoot tr {
  background-color: #f8f9fa;
}
</style>
