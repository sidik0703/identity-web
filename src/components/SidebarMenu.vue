<template>
  <div :class="['sidebar', { collapsed: !isOpen }]">
    <div class="brand">
      <img src="@/assets/logo_bolmut.png" alt="Brand Logo" class="logo" />
      <span v-if="isOpen" class="brand-text">Identity Management</span>

      <button class="toggle" @click="toggleSidebar">
        <i :class="isOpen ? 'fas fa-chevron-left' : 'fas fa-bars'"></i>
      </button>
    </div>

    <ul class="nav">
      <li
        v-for="item in menuItems"
        :key="item.label"
        :class="{ active: activePage === item.name }"
        @click="navigate(item)"
      >
        <i :class="item.icon"></i>
        <span v-if="isOpen" class="menu-label">{{ item.label }}</span>
      </li>
    </ul>

    <div class="bottom">
      <button class="logout" @click="logout">
        <i class="fas fa-sign-out-alt"></i>
        <span v-if="isOpen" class="menu-label">Sign Out</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const isOpen = ref(true)
const activePage = ref('dashboard')
const router = useRouter()

const menuItems = [
  { name: 'dashboard', label: 'Dashboard', icon: 'fas fa-home', path: '/dashboard' },
  { name: 'roles', label: 'Roles', icon: 'fas fa-user-shield', path: '/roles' },
  { name: 'services', label: 'Services', icon: 'fas fa-layer-group', path: '/services' },
  { name: 'identity', label: 'Identity', icon: 'fas fa-id-card', path: '/identity' },
]

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}

const navigate = (item) => {
  activePage.value = item.name
  router.push(item.path)
}

const logout = async () => {
  const token = localStorage.getItem('token')

  try {
    await axios.post('https://boltara.dsitechlab.com/sso/server.php/api/logout', {}, {
      headers: {
        Authorization: `Bearer ${token}`
      },
      withCredentials: true
    })
  } catch (err) {
    console.warn('Logout SSO gagal atau sudah tidak valid:', err.response?.data?.message || err.message)
  }

  try {
    await axios.get('https://boltara.dsitechlab.com/identity/server.php/logout', {
      withCredentials: true
    })
  } catch (err) {
    console.warn('Logout identity gagal:', err.response?.data?.message || err.message)
  }

  // Hapus token tetap dilakukan
  localStorage.removeItem('token')

  // Redirect ke halaman login SSO
  window.location.href = 'https://boltara.dsitechlab.com/sso-frontend'
}
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 230px;
  background: linear-gradient(to bottom, #007bff, #0056b3);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: width 0.3s ease;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.15);
  z-index: 999;
}
.sidebar.collapsed {
  width: 70px;
}

.brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 1rem;
  position: relative;
}

.brand .logo {
  width: 36px;
  height: 36px;
}

.toggle {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 0;
  margin-left: auto;
}

.toggle:hover {
  color: #ccc;
}

.brand-text {
  font-weight: bold;
  font-size: 16px;
  white-space: nowrap;
}

.nav {
  list-style: none;
  padding: 0;
  margin: 0;
}
.nav li {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem 1.2rem;
  cursor: pointer;
  transition: background 0.3s ease, color 0.3s ease;
}
.nav li i {
  font-size: 1.1rem;
}
.nav li:hover,
.nav li.active {
  background: rgba(255, 255, 255, 0.15);
}
.menu-label {
  font-size: 14px;
  transition: opacity 0.3s ease;
}

.bottom {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1rem;
  gap: 1rem;
}
.logout,
.toggle {
  background: none;
  border: none;
  color: white;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 1rem;
}
.logout:hover,
.toggle:hover {
  color: #ccc;
}
</style>
