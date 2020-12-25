<template>
  <div>
    <ul data-cy="productList" class="flex md:flex-row flex-wrap product-list">
      <li
        v-for="product in productList"
        :key="product.uuid"
        class="product-list__item xs:w-1/2 md:w-1/2 lg:w-1/3"
      >
        <product-item
          :productDetail="product"
          @add-to-bag="addBagProduct($event)"
          @add-to-wishList="addWishListProduct($event)"
          class="shadow-sm"
        />
      </li>
    </ul>
    <product-pagination @offset-updated="loadProductList" />
  </div>
</template>

<script>
import { mapActions, mapMutations, mapState } from "vuex";
import ProductItem from "@/components/product/ProductItem.vue";
import ProductPagination from "@/components/product/ProductPagination.vue";

export default {
  name: "ProductList",

  components: {
    ProductItem,
    ProductPagination
  },

  data() {
    return {
      productList: []
    };
  },

  computed: {
    ...mapState("products", ["products", "limit", "offset"])
  },

  async mounted() {
    this.loadProductList();
  },

  methods: {
    ...mapActions("products", ["fetchProducts"]),
    ...mapMutations("bag", ["addProductToBag"]),
    ...mapMutations("wishList", ["addProductToWishList"]),

    addBagProduct(product) {
      this.addProductToBag(product);
    },

    addWishListProduct(product) {
      this.addProductToWishList(product);
    },

    async loadProductList() {
      const queryParams = {
        limit: this.limit,
        offset: this.offset
      };

      await this.fetchProducts(queryParams);
      this.productList = this.products;
      this.$emit("product-list-loaded");
    }
  }
};
</script>
