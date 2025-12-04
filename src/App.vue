<template>
  <div id="app">
    
    <div class="esun-banner">
      <img src="@/assets/esun-banner.jpg" alt="玉山銀行" />
    </div>

    <!-- 導航列 -->
    <nav class="navbar">
      <div class="nav-brand">玉山電商購物中心</div>
      <div class="nav-links">
        <router-link to="/" exact-active-class="active">首頁</router-link>
        <router-link to="/products" active-class="active">商品管理</router-link>
        <router-link to="/orders" active-class="active">建立訂單</router-link>
        <router-link to="/order-list" active-class="active">訂單查詢</router-link>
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

:root {
  --esun-green: #007A69;        
  --esun-green-light: #00A88F;  
  --esun-green-dark: #005C4E;   
  --esun-gold: #C9A962;         
  --esun-bg: #F5F9F8;           
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Microsoft JhengHei', Arial, sans-serif;
  background-color: var(--esun-bg);
  color: #333;
}


.esun-banner {
  width: 100%;
  background-color: #e8f5e9;
}

.esun-banner img {
  width: 100%;
  height: auto;           
  display: block;        
  object-fit: contain;    
}

/* ===== 導航列===== */
.navbar {
  background-color: var(--esun-green);
  padding: 0 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.15);
  height: 60px;
}

.nav-brand {
  color: white;
  font-size: 22px;
  font-weight: bold;
  letter-spacing: 2px;
}

.nav-links {
  display: flex;
  gap: 10px;
}

.nav-links a {
  color: white;
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 5px;
  transition: all 0.3s;
  font-size: 15px;
}

.nav-links a:hover {
  background-color: var(--esun-green-light);
}

.nav-links a.active {
  background-color: var(--esun-green-dark);
}


.container {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
