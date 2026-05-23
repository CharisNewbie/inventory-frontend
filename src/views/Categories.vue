<template>
  <div>
    <h2>Kategori</h2>
    <div class="row mt-3 mb-4">
      <div class="col-md-4">
        <form @submit.prevent="saveCategory">
          <div class="input-group">
            <input v-model="newCategory" class="form-control" placeholder="Nama kategori baru" required />
            <button class="btn btn-primary" type="submit">Tambah</button>
          </div>
        </form>
      </div>
    </div>
    <table class="table">
      <thead>
        <tr><th>Nama Kategori</th><th>Aksi</th></tr>
      </thead>
      <tbody>
        <tr v-for="cat in categories" :key="cat.id">
          <td>{{ cat.name }}</td>
          <td>
            <button class="btn btn-sm btn-danger" @click="deleteCategory(cat.id)">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const categories = ref([])
const newCategory = ref('')

const fetchCategories = async () => {
  const { data } = await api.getCategories()
  categories.value = data
}

const saveCategory = async () => {
  await api.createCategory({ name: newCategory.value })
  newCategory.value = ''
  fetchCategories()
}

const deleteCategory = async (id) => {
  if (confirm('Hapus kategori ini?')) {
    await api.deleteCategory(id)
    fetchCategories()
  }
}

onMounted(fetchCategories)
</script>