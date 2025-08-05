<template>
  <div class="forbidden-wrapper">
    <div class="forbidden-card">
      <img src="@/assets/forbidden.png" alt="Access Denied" class="forbidden-img" />
      <h1>Akses Ditolak</h1>
      <p>Anda tidak memiliki hak akses ke halaman ini.</p>
      <router-link to="/" class="back-btn">Kembali ke Beranda</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ForbiddenPage'
}
</script>

<style scoped>
.forbidden-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9f9f9;
  padding: 2rem;
}
.forbidden-card {
  background: white;
  padding: 2rem 3rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 8px 24px rgba(0,0,0,0.1);
  max-width: 500px;
}
.forbidden-img {
  width: 120px;
  margin-bottom: 1rem;
}
h1 {
  color: #d32f2f;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
}
p {
  color: #555;
  margin-bottom: 1.5rem;
}
.back-btn {
  display: inline-block;
  padding: 10px 20px;
  background: #017bfd;
  color: white;
  border-radius: 8px;
  text-decoration: none;
}
.back-btn:hover {
  background: #005fc1;
}
</style>