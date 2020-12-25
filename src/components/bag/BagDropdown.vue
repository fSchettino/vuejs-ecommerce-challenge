<template>
  <div>
    <div class="absolute z-10 -mt-2 ml-2">
      <div class="relative">
        <div class=" w-4 h-4 bg-red-500 rounded-lg">
          <span
            data-cy="bagProductsCount"
            class="w-4 h-4 text-white text-center absolute bag-badge-count"
          >
            {{ bag.length }}
          </span>
        </div>
      </div>
    </div>
    <div class="relative">
      <button class="block h-6 w-6" @click="toggleDropdown">
        <icon-bag-list />
      </button>
      <bag-list
        class="absolute right-0"
        :class="openDropdown ? 'visible' : 'hidden'"
      />
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import IconBagList from "@/components/icons/IconBag.vue";
import BagList from "@/components/bag/BagList.vue";

export default {
  name: "BagDropdown",

  components: {
    IconBagList,
    BagList
  },

  props: {
    openDropdown: {
      type: Boolean,
      required: true
    }
  },

  data() {
    return {
      bagListDropdownIsOpen: this.openDropdown
    };
  },

  computed: {
    ...mapState("bag", ["bag"])
  },

  methods: {
    toggleDropdown() {
      this.$emit("toggle-dropdown", {
        dropdown: "bagList",
        status: this.bagListDropdownIsOpen
      });
    }
  }
};
</script>
