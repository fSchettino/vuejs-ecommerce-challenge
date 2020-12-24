<template>
  <div
    class="flex justify-between p-4 hover:bg-gray-100 border-b border-gray-200"
  >
    <img
      class="w-16 h-16 mr-3"
      :src="
        productDetail.cover_image_url +
          `?q=60&fit=crop&w=${productImageWidth}&h=${productImageHeight}`
      "
      :alt="productDetail.title"
    />
    <h5 class=" flex-grow w-24 text-xs">{{ productDetail.title }}</h5>
    <button
      class="h-6 w-4 ml-2"
      @click.stop="removeProductFromWishList(productDetail)"
    >
      <icon-remove
        class="flex-end hover:text-gray-400"
        :class="'text-gray-300'"
      />
    </button>
  </div>
</template>

<script>
import { mapMutations } from "vuex";
import IconRemove from "@/components/icons/IconRemove.vue";

export default {
  name: "WishListItem",

  components: {
    IconRemove
  },

  data() {
    return {
      productImageWidth: 72,
      productImageHeight: 72
    };
  },

  props: {
    productDetail: {
      type: Object,
      required: true
    }
  },

  methods: {
    ...mapMutations("wishList", ["removeProductFromWishList"])
  }
};
</script>
