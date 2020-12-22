<template>
  <article class="product">
    <figure class="product__image-wrapper">
      <img
        class="product__image block"
        src="../../assets/images/activity_image.jpeg"
        alt="Product"
        itemprop="image"
      />
      <button
        class="product__wishlist-button button button--round button--wishlist"
      >
        <wish-list :class="'text-gray-300'" class="hover:text-gray-700" />
      </button>
    </figure>
    <div class="product__details">
      <h1 class="product__title">Product Title</h1>
      <p class="product__subtitle">
        Product Description
      </p>
      <div class="product__price">
        <span class="product__price--strike">
          £210
        </span>
        <span class="product__price--discounted">£210</span>
      </div>
      <button class="product__add-to-cart button button--primary">
        Add to Cart
      </button>
    </div>
  </article>
</template>

<script>
import WishList from "@/components/icons/WishList.vue";

export default {
  name: "ProductItem",

  components: {
    WishList
  }
};
</script>
