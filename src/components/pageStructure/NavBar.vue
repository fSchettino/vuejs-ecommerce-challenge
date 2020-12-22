<template>
  <nav class="text-white">
    <ul class="flex">
      <li>
        <router-link to="/"><bag /></router-link>
      </li>
      <li class="ml-6">
        <router-link to="/products"><wish-list /></router-link>
      </li>
    </ul>
  </nav>
</template>

<script>
import Bag from "@/components/icons/Bag.vue";
import WishList from "@/components/icons/WishList.vue";

export default {
  name: "NavBar",

  components: {
    Bag,
    WishList
  }
};
</script>
