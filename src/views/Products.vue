<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>Daftar Barang</h2>
      <router-link to="/products/create" class="btn btn-primary">+ Tambah Barang</router-link>
    </div>
    <table class="table table-striped">
      <thead>
        <tr>
          <th>Kode</th>
          <th>Nama</th>
          <th>Kategori</th>
          <th>Harga</th>
          <th>Stok</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in products" :key="product.id">
          <td>{{ product.code }}</td>
          <td>{{ product.name }}</td>
          <td>{{ product.category?.name }}</td>
          <td>{{ formatCurrency(product.price) }}</td>
          <td>{{ product.stock }}</td>
          <td>
            <router-link :to="`/products/${product.id}/edit`" class="btn btn-sm btn-warning me-1">Edit</router-link>
            <button class="btn btn-sm btn-danger" @click="deleteProduct(product.id)">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const products = ref([])

const formatCurrency = (value) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value)
}

const fetchProducts = async () => {
  try {
    const { data } = await api.getProducts()
    products.value = data
  } catch (error) {
    console.error('Gagal memuat produk:', error)
  }
}

const deleteProduct = async (id) => {
  if (confirm('Yakin hapus produk ini?')) {
    await api.deleteProduct(id)
    fetchProducts()
  }
}

onMounted(fetchProducts)
</script>