<template>
  <header class="sticky top-0 flex items-center justify-between px-4 py-3">
    <AppBrand />
    <NavBar />
  </header>
</template>

<script>
import AppBrand from "@/components/AppBrand.vue";
import NavBar from "@/components/NavBar.vue";

export default {
  name: "AppHeader",

  components: {
    AppBrand,
    NavBar
  }
};
</script>
