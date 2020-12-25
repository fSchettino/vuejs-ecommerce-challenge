<template>
  <div class="flex flex-row items-center">
    <span v-if="totalPrice > 0" class="mr-3">{{ formattedTotalPrice }}</span>
    <bag-dropdown
      data-cy="bagDropdown"
      v-if="totalPrice > 0"
      :openDropdown="bagListDropdownIsOpen"
      @toggle-dropdown="controlDropdownMenus($event)"
      class="relative z-11"
    />
    <wish-list-dropdown
      data-cy="wishListDropdown"
      v-if="wishList.length > 0"
      :openDropdown="wishListDropdownIsOpen"
      @toggle-dropdown="controlDropdownMenus($event)"
      class="ml-3 relative z-10"
    />
  </div>
</template>

<script>
import { mapState, mapGetters } from "vuex";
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

  computed: {
    ...mapState("wishList", ["wishList"]),
    ...mapGetters("bag", ["totalPrice", "formattedTotalPrice"])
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
    }
  }
};
</script>
