<template>
  <header
    class="sticky top-0 z-10 shadow-sm flex items-center justify-between px-4 py-3"
  >
    <AppBrand />
    <NavBar />
  </header>
</template>

<script>
import AppBrand from "@/components/pageStructure/AppBrand.vue";
import NavBar from "@/components/pageStructure/NavBar.vue";

export default {
  name: "AppHeader",

  components: {
    AppBrand,
    NavBar
  }
};
</script>
