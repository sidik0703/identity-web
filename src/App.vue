<template>
  <div id="app" style="display: flex">
    <SidebarMenu />
    <div style="margin-left: 220px; width: calc(100% - 220px); padding: 20px;">
      <router-view />
    </div>
  </div>
</template>


<script setup>
import { onMounted } from 'vue'
import { checkLoginStatus } from '@/utils/auth'
import SidebarMenu from './components/SidebarMenu.vue'

onMounted(async () => {
  const user = await checkLoginStatus()
  if (!user) {
    window.location.href = 'https://boltara.dsitechlab.com/sso-frontend'
  }
})
</script>

<style>
.layout {
  display: flex;
  min-height: 100vh;
}
.content {
  flex-grow: 1;
  padding: 1rem;
  background-color: #f9f9f9;
}
</style>