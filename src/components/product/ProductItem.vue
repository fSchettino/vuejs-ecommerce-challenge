<template>
  <article class="product" ref="productItem">
    <figure class="product__image-wrapper">
      <img
        class="product__image"
        :src="
          productDetail.cover_image_url +
            `?q=60&fit=crop&w=${productImageWidth}&h=${productImageHeight}`
        "
        :alt="productDetail.title"
      />
      <button
        data-cy="addToWishListButton"
        class="product__wishlist-button button button--round button--wishlist"
        @click="$emit('add-to-wishList', productDetail)"
      >
        <icon-wish-list :class="'text-gray-300'" class="hover:text-gray-700" />
      </button>
    </figure>
    <div class="product__details">
      <h1 class="product__title">{{ productDetail.title }}</h1>
      <p class="product__subtitle">
        {{ productDetail.description }}
      </p>
      <div class="product__price">
        <span v-if="productDetail.discount > 0" class="product__price--strike">
          <!--
            Warning: "net_price" property referenced in challenge README.md file
            is not available on objects retrieved from API.
          -->
          {{ productDetail.retail_price.formatted_value }}
        </span>
        <span class="product__price--discounted">{{
          productDetail.retail_price.formatted_value
        }}</span>
      </div>
      <button
        data-cy="addToBagButton"
        class="product__add-to-cart button button--primary"
        @click="$emit('add-to-bag', productDetail)"
      >
        Add to Cart
      </button>
    </div>
  </article>
</template>

<script>
import IconWishList from "@/components/icons/IconWishList.vue";

export default {
  name: "ProductItem",

  components: {
    IconWishList
  },

  data() {
    return {
      productImageWidth: 300,
      productImageHeight: 300
    };
  },

  props: {
    productDetail: {
      type: Object,
      required: true
    }
  },

  mounted() {
    const imageSideSize = this.$refs.productItem.clientWidth;
    this.productImageWidth = imageSideSize;
    this.productImageHeight = imageSideSize;
  }
};
</script>
