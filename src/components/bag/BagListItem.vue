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
    <div class="w-24 flex-auto">
      <h5 class="text-xs">{{ productDetail.title }}</h5>
      <p class="mt-2">
        <span class="font-bold">{{ productDetail.quantity }}</span> X
        <span class="font-bold">{{
          productDetail.retail_price.formatted_value
        }}</span>
      </p>
    </div>
    <button
      class="h-6 w-4 ml-2"
      @click.stop="removeProductFromBag(productDetail)"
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
  name: "BagListItem",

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
    ...mapMutations("bag", ["removeProductFromBag"])
  }
};
</script>
