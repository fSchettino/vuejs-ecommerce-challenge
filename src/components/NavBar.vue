<template>
  <nav class="text-white">
    <ul class="flex">
      <li>
        <router-link to="/">Bag</router-link>
      </li>
      <li class="ml-3">
        <router-link to="/products">Wishlist</router-link>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: "NavBar"
};
</script>
