<template>
  <div>
    <h2>Transaksi Baru</h2>
    <form @submit.prevent="submitTransaction">
      <div class="mb-3">
        <label class="form-label">Tipe Transaksi</label>
        <select v-model="form.type" class="form-select" required>
          <option value="masuk">Barang Masuk</option>
          <option value="keluar">Barang Keluar</option>
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label">Produk</label>
        <select v-model="form.product_id" class="form-select" required @change="updatePrice">
          <option value="">Pilih Produk</option>
          <option v-for="product in products" :key="product.id" :value="product.id">
            {{ product.name }} (Stok: {{ product.stock }}) - {{ formatCurrency(product.price) }}
          </option>
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label">Jumlah</label>
        <input v-model.number="form.quantity" type="number" class="form-control" min="1" required />
      </div>
      <div class="mb-3" v-if="form.product_id">
        <strong>Total: {{ formatCurrency(totalPrice) }}</strong>
      </div>
      <button type="submit" class="btn btn-primary">Simpan Transaksi</button>
      <router-link to="/transactions" class="btn btn-secondary ms-2">Batal</router-link>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

const router = useRouter()
const products = ref([])
const form = ref({
  type: 'masuk',
  product_id: '',
  quantity: 1
})

const totalPrice = computed(() => {
  if (!form.value.product_id) return 0
  const product = products.value.find(p => p.id == form.value.product_id)
  return product ? product.price * form.value.quantity : 0
})

const formatCurrency = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value)

onMounted(async () => {
  const { data } = await api.getProducts()
  products.value = data
})

const submitTransaction = async () => {
  try {
    await api.createTransaction({
      ...form.value,
      total_price: totalPrice.value
    })
    router.push('/transactions')
  } catch (error) {
    console.error('Gagal membuat transaksi:', error)
    alert('Terjadi kesalahan, pastikan stok mencukupi untuk transaksi keluar.')
  }
}
</script>