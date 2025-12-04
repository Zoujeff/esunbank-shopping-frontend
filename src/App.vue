<template>
  <div id="app">
    <!-- 導航列 -->
    <nav class="navbar">
      <div class="nav-brand">玉山電商購物中心</div>
      <div class="nav-links">
        <router-link to="/">首頁</router-link>
        <router-link to="/products">商品管理</router-link>
        <router-link to="/orders">建立訂單</router-link>
        <router-link to="/order-list">訂單查詢</router-link>
      </div>
    </nav>

    <!-- 主要內容 -->
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
.navbar {
  background-color: #007bff;
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

.nav-brand {
  color: white;
  font-size: 24px;
  font-weight: bold;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 5px;
  transition: background-color 0.3s;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  background-color: rgba(255,255,255,0.2);
}

.container {
  padding: 30px;
}
</style>
