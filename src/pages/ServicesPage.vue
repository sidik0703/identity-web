<template>
  <div class="dashboard">
    <h2>Services</h2>

    <!-- FORM INPUT -->
    <form @submit.prevent="submitForm" class="form-grid">
      <div class="form-group">
        <label for="kode">Kode</label>
        <input id="kode" v-model="form.kode" placeholder="Tanpa Spasi, gunakan _" required />
      </div>

      <div class="form-group">
        <label for="nama">Nama Layanan</label>
        <input id="nama" v-model="form.nama_layanan" placeholder="Contoh: SIMUDAH" required />
      </div>

      <div class="form-group">
        <label for="policy">Device Policy</label>
        <select id="policy" v-model="form.device_policy" required>
          <option disabled value="">Pilih Policy</option>
          <option value="SINGLE_DEVICE">SINGLE_DEVICE</option>
          <option value="MULTI_DEVICE">MULTI_DEVICE</option>
          <option value="FLEXIBLE">FLEXIBLE</option>
        </select>
      </div>

      <div class="form-group">
        <label for="backend">Backend Path</label>
        <input id="backend" v-model="form.backend_path" placeholder="/api/backend-path" required />
      </div>

      <div class="form-group">
        <label for="frontend">Frontend Path</label>
        <input id="frontend" v-model="form.frontend_path" placeholder="/dashboard/front" required />
      </div>

      <div class="form-group full-width">
        <button type="submit" :disabled="loading">
          {{ loading ? 'Menyimpan...' : 'Simpan' }}
        </button>
      </div>
    </form>

    <!-- TABEL -->
    <h3>Daftar Service</h3>
    <div v-if="loadingTable">Memuat data...</div>
    <table v-else>
      <thead>
        <tr>
          <th>Kode</th>
          <th>Nama Layanan</th>
          <th>Device Policy</th>
          <th>Backend Path</th>
          <th>Frontend Path</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in paginatedServices" :key="item.id">
          <td>{{ item.kode }}</td>
          <td>{{ item.nama_layanan }}</td>
          <td>{{ item.device_policy }}</td>
          <td>{{ item.backend_path }}</td>
          <td>{{ item.frontend_path }}</td>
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
        nama_layanan: '',
        device_policy: '',
        backend_path: '',
        frontend_path: ''
      },
      services: [],
      loading: false,
      loadingTable: false,
      page: 1,
      perPage: 10
    }
  },
  computed: {
    paginatedServices() {
      const start = (this.page - 1) * this.perPage
      return this.services.slice(start, start + this.perPage) // ← perbaiki ini
    },
    totalPages() {
      return Math.ceil(this.services.length / this.perPage) // ← dan ini
    }
  },
  mounted() {
    this.fetchServices()
  },
  methods: {
    async fetchServices() {
      this.loadingTable = true
      try {
        const res = await api.post('/api/get-all-service')
        this.services = res.data
      } catch (err) {
        console.error('Gagal memuat services:', err)
      } finally {
        this.loadingTable = false
      }
    },
    async submitForm() {
      this.loading = true
      const payload = { ...this.form }

      try {
        await api.post('/api/act-service', payload)
        this.fetchServices()  // ← fix di sini
        this.form = {
          kode: '',
          nama_layanan: '',
          device_policy: '',
          backend_path: '',
          frontend_path: ''
        }
        alert('✅ Data berhasil disimpan.')
      } catch (err) {
        if (err.response?.data?.errors) {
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
      try {
        await api.post(`/api/del-service/${id}`)
        this.fetchServices()
      } catch (err) {
        alert('Gagal menghapus data.')
      }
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

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  background: #fdfdfd;
  padding: 1.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  margin-bottom: 2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.4rem;
  font-weight: 600;
  font-size: 0.95rem;
  color: #333;
}

.form-group input,
.form-group select {
  padding: 0.6rem 0.75rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 0.95rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

button {
  padding: 0.75rem 1rem;
  font-size: 1rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.2s ease;
}

button:hover {
  background-color: #0056b3;
}

button:disabled {
  background: #aaa;
  cursor: not-allowed;
}

.full-width {
  grid-column: 1 / -1;
}
</style>