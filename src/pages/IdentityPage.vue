<template>
  <div class="dashboard">
    <h2>Manajemen Pengguna</h2>

    <!-- FORM INPUT -->
    <form @submit.prevent="submitForm">
      <input v-model="form.nip_target" placeholder="Masukkan NIP" required />

      <label>Layanan:</label>
      <div class="checkbox-group">
        <label v-for="service in services" :key="service.id">
          <input type="checkbox" :value="service.id" v-model="form.service_ids" />
          {{ service.nama_layanan }}
        </label>
      </div>

      <label>Roles:</label>
      <div class="checkbox-group">
        <label v-for="role in roles" :key="role.id">
          <input type="checkbox" :value="role.id" v-model="form.role_type_ids" />
          {{ role.nama }}
        </label>
      </div>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Menyimpan...' : 'Simpan' }}
      </button>
    </form>

    <!-- TABEL -->
    <h3>Daftar Role & Layanan</h3>
    <div v-if="loadingTable">Memuat data...</div>
    <table v-else>
      <thead>
        <tr>
          <th>NIP</th>
          <th>Layanan</th>
          <th>Role</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in paginatedUserRoles" :key="item.id">
          <td>{{ item.nip }}</td>
          <td>{{ item.service.kode }}</td>
          <td>{{ item.role_types.nama }}</td>
          <td><button @click="hapus(item.id)">Hapus</button></td>
        </tr>
      </tbody>
    </table>

    <!-- PAGINATION -->
    <div class="pagination" v-if="totalPages > 1">
      <button @click="page--" :disabled="page === 1">«</button>
      <span>Halaman {{ page }} dari {{ totalPages }}</span>
      <button @click="page++" :disabled="page === totalPages">»</button>
    </div>
  </div>
</template>

<script>
import api from '@/axios'

export default {
  data() {
    return {
      form: {
        nip: '',
        service_ids: [],
        role_type_ids: []
      },
      services: [],
      roles: [],
      userRoles: [],
      loading: false,
      loadingTable: false,
      page: 1,
      perPage: 10
    }
  },
  computed: {
    paginatedUserRoles() {
      const start = (this.page - 1) * this.perPage
      return this.userRoles.slice(start, start + this.perPage)
    },
    totalPages() {
      return Math.ceil(this.userRoles.length / this.perPage)
    }
  },
  mounted() {
    this.fetchServices()
    this.fetchRoles()
    this.fetchUserRoles()
  },
  methods: {
    async fetchServices() {
      const res = await api.post('/api/get-all-service')
      this.services = res.data
    },
    async fetchRoles() {
      const res = await api.post('/api/get-all-role')
      this.roles = res.data
    },
    async fetchUserRoles() {
      this.loadingTable = true
      const res = await api.post('/api/get-all-user-role-servie')
      this.userRoles = res.data
      this.loadingTable = false
    },
    async submitForm() {
      this.loading = true
      const payload = {
        nip_target: this.form.nip_target,
        roles: []
      }

      for (const service_id of this.form.service_ids) {
        for (const role_type_id of this.form.role_type_ids) {
          payload.roles.push({ service_id, role_type_id })
        }
      }

      try {
        await api.post('/api/act-user-role-servie', payload)
        this.fetchUserRoles()
        this.form.nip_target = ''
        this.form.service_ids = []
        this.form.role_type_ids = []
      } finally {
        this.loading = false
      }
    },
    async hapus(id) {
      await api.post(`/api/del-user-role-service/${id}`)
      this.fetchUserRoles()
    }
  }
}
</script>

<style scoped>
.dashboard {
  padding: 2rem;
  font-family: 'Segoe UI', sans-serif;
}
form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: #f8f8f8;
  padding: 1rem;
  border-radius: 8px;
}
input, select {
  padding: 0.5rem;
  border: 1px solid #ccc;
}
.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
table {
  width: 100%;
  margin-top: 1rem;
  border-collapse: collapse;
}
th, td {
  padding: 0.75rem;
  border: 1px solid #ccc;
}
.pagination {
  margin-top: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
button {
  padding: 0.5rem 1rem;
  background: #007bff;
  border: none;
  color: white;
  cursor: pointer;
  border-radius: 4px;
}
button:disabled {
  background: #aaa;
  cursor: not-allowed;
}
</style>