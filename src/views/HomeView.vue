<template>
  <div class="home">
    <div class="welcome-card">
      <h1>歡迎來到玉山電商購物中心</h1>
      <p>這是一個電商購物平台系統</p>
      
      <div class="features">
        <div class="feature-item">
          <h3>商品管理</h3>
          <p>新增和管理商品資訊</p>
          <router-link to="/products" class="btn btn-primary">前往管理</router-link>
        </div>
        
        <div class="feature-item">
          <h3>建立訂單</h3>
          <p>選購商品並建立訂單</p>
          <router-link to="/orders" class="btn btn-success">開始購物</router-link>
        </div>
        
        <div class="feature-item">
          <h3>訂單查詢</h3>
          <p>查看所有訂單記錄</p>
          <router-link to="/order-list" class="btn btn-primary">查詢訂單</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.welcome-card {
  text-align: center;
  padding: 50px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
}

.welcome-card h1 {
  color: #007A69;  
  margin-bottom: 10px;
  font-size: 28px;
}

.welcome-card > p {
  color: #666;
  margin-bottom: 40px;
}

.features {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.feature-item {
  background: #F5F9F8;
  padding: 30px;
  border-radius: 10px;
  width: 250px;
  border: 1px solid #e0e0e0;
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 122, 105, 0.15);
}

.feature-item h3 {
  margin-bottom: 10px;
  color: #333;
}

.feature-item p {
  margin-bottom: 20px;
  color: #666;
}
</style>
