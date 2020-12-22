<template>
  <div class="flex flex-row">
    <bag-dropdown
      :openDropdown="bagListDropdownIsOpen"
      @toggle-dropdown="controlDropdownMenus($event)"
    />
    <wish-list-dropdown
      :openDropdown="wishListDropdownIsOpen"
      @toggle-dropdown="controlDropdownMenus($event)"
      class="ml-3"
    />
    <button
      v-if="bagListDropdownIsOpen || wishListDropdownIsOpen"
      @click="closeDropdowns"
      class="fixed top-14 right-0 bottom-0 left-0 h-full w-full"
    />
  </div>
</template>

<script>
import BagDropdown from "@/components/bag/BagDropdown.vue";
import WishListDropdown from "@/components/wishList/WishListDropdown.vue";

export default {
  name: "NavBar",

  components: {
    BagDropdown,
    WishListDropdown
  },

  data() {
    return {
      bagListDropdownIsOpen: false,
      wishListDropdownIsOpen: false
    };
  },

  methods: {
    controlDropdownMenus(eventPayload) {
      if (eventPayload.dropdown === "bagList") {
        this.bagListDropdownIsOpen = !this.bagListDropdownIsOpen;
        if (this.bagListDropdownIsOpen) {
          this.wishListDropdownIsOpen = false;
        }
      }

      if (eventPayload.dropdown === "wishList") {
        this.wishListDropdownIsOpen = !this.wishListDropdownIsOpen;
        if (this.wishListDropdownIsOpen) {
          this.bagListDropdownIsOpen = false;
        }
      }
    },

    closeDropdowns() {
      this.bagListDropdownIsOpen = false;
      this.wishListDropdownIsOpen = false;
    }
  }
};
</script>
