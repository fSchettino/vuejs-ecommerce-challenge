<template>
  <ul class="mt-2 w-64 shadow-lg bg-gray-100">
    <li>
      <wish-list-item />
    </li>
  </ul>
</template>

<script>
import WishListItem from "@/components/wishList/WishListItem.vue";

export default {
  name: "WishList",

  components: {
    WishListItem
  }
};
</script>
