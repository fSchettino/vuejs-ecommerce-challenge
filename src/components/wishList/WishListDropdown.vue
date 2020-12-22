<template>
  <div class="relative">
    <button class="block h-6 w-6" @click="toggleDropdown">
      <icon-wish-list />
    </button>
    <wish-list
      class="absolute right-0"
      :class="openDropdown ? 'visible' : 'hidden'"
    />
  </div>
</template>

<script>
import IconWishList from "@/components/icons/IconWishList.vue";
import WishList from "@/components/wishList/WishList.vue";

export default {
  name: "WishListDropdown",

  components: {
    IconWishList,
    WishList
  },

  props: {
    openDropdown: {
      type: Boolean,
      required: true
    }
  },

  data() {
    return {
      wishListDropdownIsOpen: this.openDropdown
    };
  },

  methods: {
    toggleDropdown() {
      this.$emit("toggle-dropdown", {
        dropdown: "wishList",
        status: this.wishListDropdownIsOpen
      });
    }
  }
};
</script>
