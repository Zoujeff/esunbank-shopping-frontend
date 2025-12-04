<template>
  <div class="order-list">
    <h2>訂單查詢</h2>

    <div class="card">
      <h3 class="card-title">所有訂單</h3>
      
      <table v-if="orders.length > 0">
        <thead>
          <tr>
            <th>訂單編號</th>
            <th>會員編號</th>
            <th>訂單金額</th>
            <th>付款狀態</th>
            <th>建立時間</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.orderId">
            <td>{{ order.orderId }}</td>
            <td>{{ order.memberId }}</td>
            <td>NT$ {{ order.totalPrice.toLocaleString() }}</td>
            <td>
              <span :class="order.payStatus === 1 ? 'status-paid' : 'status-unpaid'">
                {{ order.payStatus === 1 ? '已付款' : '未付款' }}
              </span>
            </td>
            <td>{{ formatDate(order.createdAt) }}</td>
            <td>
              <button @click="showDetail(order)" class="btn btn-primary btn-sm">
                查看明細
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <p v-else class="no-data">目前沒有訂單資料</p>
    </div>

    <!-- 訂單明細彈窗 -->
    <div class="modal" v-if="selectedOrder" @click.self="selectedOrder = null">
      <div class="modal-content">
        <h3>訂單明細 - {{ selectedOrder.orderId }}</h3>
        
        <table>
          <thead>
            <tr>
              <th>商品編號</th>
              <th>商品名稱</th>
              <th>單價</th>
              <th>數量</th>
              <th>小計</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in selectedOrder.items" :key="index">
              <td>{{ item.productId }}</td>
              <td>{{ item.productName }}</td>
              <td>NT$ {{ item.standPrice.toLocaleString() }}</td>
              <td>{{ item.quantity }}</td>
              <td>NT$ {{ item.itemPrice.toLocaleString() }}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colspan="4" style="text-align: right; font-weight: bold;">總計：</td>
              <td style="font-weight: bold;">NT$ {{ selectedOrder.totalPrice.toLocaleString() }}</td>
            </tr>
          </tfoot>
        </table>
        
        <button @click="selectedOrder = null" class="btn btn-danger" style="margin-top: 15px;">
          關閉
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { getAllOrders } from '@/api'

export default {
  name: 'OrderListView',
  data() {
    return {
      orders: [],
      selectedOrder: null
    }
  },
  mounted() {
    this.loadOrders()
  },
  methods: {
    async loadOrders() {
      try {
        const response = await getAllOrders()
        if (response.data.success) {
          this.orders = response.data.data
        }
      } catch (error) {
        console.error('載入訂單失敗:', error)
      }
    },
    showDetail(order) {
      this.selectedOrder = order
    },
    formatDate(dateStr) {
      if (!dateStr) return '-'
      const date = new Date(dateStr)
      return date.toLocaleString('zh-TW')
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

.status-paid {
  color: #28a745;
  font-weight: bold;
}

.status-unpaid {
  color: #dc3545;
  font-weight: bold;
}

.btn-sm {
  padding: 5px 10px;
  font-size: 12px;
}

/* 彈窗樣式 */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 10px;
  max-width: 800px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-content h3 {
  margin-bottom: 20px;
  color: #007bff;
}
</style>
