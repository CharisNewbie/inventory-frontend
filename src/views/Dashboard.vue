<template>
  <div>
    <h2>Dashboard</h2>
    <div class="row mt-4" v-if="stats">
      <div class="col-md-3">
        <div class="card text-white bg-primary mb-3">
          <div class="card-body">
            <h5 class="card-title">Total Barang</h5>
            <p class="card-text display-6">{{ stats.total_products }}</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card text-white bg-success mb-3">
          <div class="card-body">
            <h5 class="card-title">Total Kategori</h5>
            <p class="card-text display-6">{{ stats.total_categories }}</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card text-white bg-warning mb-3">
          <div class="card-body">
            <h5 class="card-title">Transaksi Hari Ini</h5>
            <p class="card-text display-6">{{ stats.transactions_today }}</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card text-white bg-info mb-3">
          <div class="card-body">
            <h5 class="card-title">Stok Rendah</h5>
            <p class="card-text display-6">{{ stats.low_stock_products }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const stats = ref(null)

onMounted(async () => {
  try {
    const { data } = await api.getDashboard()
    stats.value = data
  } catch (error) {
    console.error('Gagal memuat dashboard:', error)
  }
})
</script>