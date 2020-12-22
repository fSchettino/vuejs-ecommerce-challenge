<template>
  <div class="relative">
    <button class="block h-6 w-6" @click="toggleDropdown">
      <icon-bag-list />
    </button>
    <bag-list
      class="absolute right-0"
      :class="openDropdown ? 'visible' : 'hidden'"
    />
  </div>
</template>

<script>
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
