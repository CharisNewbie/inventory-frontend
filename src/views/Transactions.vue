<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>Riwayat Transaksi</h2>
      <router-link to="/transactions/create" class="btn btn-primary">+ Transaksi Baru</router-link>
    </div>
    <table class="table table-bordered">
      <thead>
        <tr>
          <th>No</th>
          <th>Tanggal</th>
          <th>Tipe</th>
          <th>Produk</th>
          <th>Jumlah</th>
          <th>Total Harga</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(trx, index) in transactions" :key="trx.id">
          <td>{{ index + 1 }}</td>
          <td>{{ formatDate(trx.created_at) }}</td>
          <td><span :class="trx.type === 'masuk' ? 'text-success' : 'text-danger'">{{ trx.type }}</span></td>
          <td>{{ trx.product?.name }}</td>
          <td>{{ trx.quantity }}</td>
          <td>{{ formatCurrency(trx.total_price) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const transactions = ref([])

const formatDate = (dateString) => new Date(dateString).toLocaleDateString('id-ID')
const formatCurrency = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value)

onMounted(async () => {
  const { data } = await api.getTransactions()
  transactions.value = data
})
</script>