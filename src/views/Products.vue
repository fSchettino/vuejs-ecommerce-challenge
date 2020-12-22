<template>
  <section class="w-full ">
    <product-list />
  </section>
</template>

<script>
import ProductList from "../components/product/ProductList.vue";

export default {
  name: "Products",

  components: {
    ProductList
  }
};
</script>
