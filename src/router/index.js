import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Products from '../views/Products.vue'
import ProductForm from '../views/ProductForm.vue'
import Categories from '../views/Categories.vue'
import Transactions from '../views/Transactions.vue'
import TransactionForm from '../views/TransactionForm.vue'

const routes = [
  { path: '/', name: 'Dashboard', component: Dashboard },
  { path: '/products', name: 'Products', component: Products },
  { path: '/products/create', name: 'ProductCreate', component: ProductForm },
  { path: '/products/:id/edit', name: 'ProductEdit', component: ProductForm, props: true },
  { path: '/categories', name: 'Categories', component: Categories },
  { path: '/transactions', name: 'Transactions', component: Transactions },
  { path: '/transactions/create', name: 'TransactionCreate', component: TransactionForm },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router