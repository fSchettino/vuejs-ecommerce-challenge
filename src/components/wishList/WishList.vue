<template>
  <div class="mt-2 w-64 shadow-lg bg-white">
    <ul data-cy="wishListProductList" class="mb-6">
      <li v-for="(product, index) in wishList" :key="index">
        <wish-list-item :productDetail="product" />
      </li>
    </ul>
    <btn-close @close="closeWishList" label="Close wishList" />
  </div>
</template>

<script>
import { mapState } from "vuex";
import WishListItem from "@/components/wishList/WishListItem.vue";
import BtnClose from "@/components/commons/BtnClose.vue";

export default {
  name: "WishList",

  components: {
    WishListItem,
    BtnClose
  },

  computed: {
    ...mapState("wishList", ["wishList"])
  },

  methods: {
    closeWishList() {
      this.$parent.$parent.wishListDropdownIsOpen = false;
    }
  }
};
</script>
