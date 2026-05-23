<template>
  <div>
    <h2>{{ isEdit ? 'Edit Barang' : 'Tambah Barang' }}</h2>
    <form @submit.prevent="saveProduct">
      <div class="mb-3">
        <label class="form-label">Kode Barang</label>
        <input v-model="form.code" class="form-control" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Nama Barang</label>
        <input v-model="form.name" class="form-control" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Kategori</label>
        <select v-model="form.category_id" class="form-select" required>
          <option value="">Pilih Kategori</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
        </select>
      </div>
      <div class="mb-3">
        <label class="form-label">Harga</label>
        <input v-model.number="form.price" type="number" class="form-control" required />
      </div>
      <div class="mb-3">
        <label class="form-label">Stok</label>
        <input v-model.number="form.stock" type="number" class="form-control" required />
      </div>
      <button type="submit" class="btn btn-success">Simpan</button>
      <router-link to="/products" class="btn btn-secondary ms-2">Batal</router-link>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const router = useRouter()
const isEdit = route.name === 'ProductEdit'
const categories = ref([])
const form = ref({
  code: '',
  name: '',
  category_id: '',
  price: 0,
  stock: 0
})

onMounted(async () => {
  const { data } = await api.getCategories()
  categories.value = data

  if (isEdit) {
    const { data: product } = await api.getProduct(route.params.id)
    form.value = {
      code: product.code,
      name: product.name,
      category_id: product.category_id,
      price: product.price,
      stock: product.stock
    }
  }
})

const saveProduct = async () => {
  try {
    if (isEdit) {
      await api.updateProduct(route.params.id, form.value)
    } else {
      await api.createProduct(form.value)
    }
    router.push('/products')
  } catch (error) {
    console.error('Gagal menyimpan produk:', error)
  }
}
</script>