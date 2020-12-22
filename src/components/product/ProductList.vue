<template>
  <div>
    <ul class="flex flex-wrap product-list">
      <li class="product-list__item">
        <product-item />
      </li>
    </ul>
    <product-pagination />
  </div>
</template>

<script>
import { mapActions } from "vuex";
import ProductItem from "@/components/product/ProductItem.vue";
import ProductPagination from "@/components/product/ProductPagination.vue";

export default {
  name: "ProductList",

  components: {
    ProductItem,
    ProductPagination
  },

  methods: {
    ...mapActions("products", ["fetchProducts"])
  },

  mounted() {
    this.fetchProducts();
  }
};
</script>
