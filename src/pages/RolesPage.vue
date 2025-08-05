<template>
  <div class="dashboard">
    <h2>Roles</h2>

    <!-- FORM INPUT -->
    <form @submit.prevent="submitForm">
      <input v-model="form.kode" placeholder="Masukkan Kode (Tanpa Spasi atau gunakan _)" required />
      <input v-model="form.nama" placeholder="Masukkan Keterangan" required />

      <button type="submit" :disabled="loading">
        {{ loading ? 'Menyimpan...' : 'Simpan' }}
      </button>
    </form>

    <!-- TABEL -->
    <h3>Daftar Roles</h3>
    <div v-if="loadingTable">Memuat data...</div>
    <table v-else>
      <thead>
        <tr>
          <th>Kode</th>
          <th>Keterangan</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in paginatedRoles" :key="item.id">
          <td>{{ item.kode }}</td>
          <td>{{ item.nama }}</td>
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
        kode: '',
        nama: ''
      },
      roles: [],
      loading: false,
      loadingTable: false,
      page: 1,
      perPage: 10
    }
  },
  computed: {
    paginatedRoles() {
      const start = (this.page - 1) * this.perPage
      return this.roles.slice(start, start + this.perPage) // ← perbaiki ini
    },
    totalPages() {
      return Math.ceil(this.roles.length / this.perPage) // ← dan ini
    }
  },
  mounted() {
    this.fetchRoles()
  },
  methods: {
    async fetchRoles() {
      this.loadingTable = true
      try {
        const res = await api.post('/api/get-all-role')
        this.roles = res.data
      } catch (err) {
        console.error('Gagal memuat roles:', err)
      } finally {
        this.loadingTable = false
      }
    },
    async submitForm() {
      this.loading = true
      const payload = {
        kode: this.form.kode,
        nama: this.form.nama
      }

      try {
        await api.post('/api/act-role', payload)
        this.fetchRoles()
        this.form.kode = ''
        this.form.nama = ''
      } catch (err) {
        if (err.response?.data?.errors) {
          // Menampilkan semua pesan error dari backend
          alert(Object.values(err.response.data.errors).join('\n'))
        } else {
          alert('Terjadi kesalahan saat menyimpan data.')
          console.error(err)
        }
      } finally {
        this.loading = false
      }
    },
    async hapus(id) {
      await api.post(`/api/del-role/${id}`)
      this.fetchRoles()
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