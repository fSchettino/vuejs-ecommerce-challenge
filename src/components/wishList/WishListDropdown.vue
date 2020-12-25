<template>
  <div>
    <div class="absolute z-10 -mt-2 ml-2">
      <div class="relative">
        <div class=" w-4 h-4 bg-red-500 rounded-lg">
          <span
            data-cy="wishListProductsCount"
            class="w-4 h-4 text-white text-center absolute bag-badge-count"
          >
            {{ wishList.length }}
          </span>
        </div>
      </div>
    </div>
    <div class="relative">
      <button class="block h-6 w-6" @click="toggleDropdown">
        <icon-wish-list />
      </button>
      <wish-list
        class="absolute right-0"
        :class="openDropdown ? 'visible' : 'hidden'"
      />
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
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

  computed: {
    ...mapState("wishList", ["wishList"])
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
