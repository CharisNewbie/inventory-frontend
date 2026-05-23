<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">Inventory</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item"><router-link class="nav-link" to="/">Dashboard</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/products">Barang</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/categories">Kategori</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/transactions">Transaksi</router-link></li>
        </ul>
      </div>
    </div>
  </nav>
</template>