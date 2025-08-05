<template>
  <div class="dashboard">
    <h2>Manajemen Pengguna</h2>

    <!-- FORM INPUT -->
    <form @submit.prevent="submitForm">
      <input v-model="form.nip" placeholder="Masukkan NIP" required />
      
      <select v-model="form.service_id" required>
        <option disabled value="">Pilih Layanan</option>
        <option v-for="service in services" :key="service.id" :value="service.id">
          {{ service.nama_layanan }}
        </option>
      </select>

      <select v-model="form.role_type_id" required>
        <option disabled value="">Pilih Role</option>
        <option v-for="role in roles" :key="role.id" :value="role.id">
          {{ role.nama }}
        </option>
      </select>

      <button type="submit">Simpan</button>
    </form>

    <!-- TABEL -->
    <h3>Daftar Role & Layanan</h3>
    <table>
      <thead>
        <tr>
          <th>NIP</th>
          <th>Layanan</th>
          <th>Role</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in userRoles" :key="item.id">
          <td>{{ item.nip }}</td>
          <td>{{ item.service.kode }}</td>
          <td>{{ item.role_types.nama }}</td>
          <td><button @click="hapus(item.id)">Hapus</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import api from '@/axios';

export default {
  data() {
    return {
      form: {
        nip: '',
        service_id: '',
        role_type_id: ''
      },
      services: [],
      roles: [],
      userRoles: []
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
      const res = await api.post('/api/get-all-user-role-servie')
      this.userRoles = res.data
    },
    async submitForm() {
      const payload = {
        nip: this.form.nip,
        roles: [
          {
            service_id: this.form.service_id,
            role_type_id: this.form.role_type_id
          }
        ]
      }

      await api.post('/api/act-user-role-servie', payload)
      this.fetchUserRoles()
      this.form.nip = ''
      this.form.service_id = ''
      this.form.role_type_id = ''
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
}
form {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}
form input,
form select {
  padding: 0.5rem;
}
table {
  width: 100%;
  border-collapse: collapse;
}
table, th, td {
  border: 1px solid #ddd;
}
th, td {
  padding: 0.5rem;
  text-align: left;
}
</style>