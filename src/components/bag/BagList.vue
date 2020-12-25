<template>
  <div class="mt-2 w-64 shadow-lg bg-white">
    <ul data-cy="bagProductList">
      <li v-for="(product, index) in bag" :key="index">
        <bag-list-item :productDetail="product" />
      </li>
    </ul>
    <bag-list-total />
    <btn-close @close="closeBag" label="Close bag" />
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import BagListItem from "@/components/bag/BagListItem.vue";
import BagListTotal from "@/components/bag/BagListTotal.vue";
import BtnClose from "@/components/commons/BtnClose.vue";

export default {
  name: "BagList",

  components: {
    BagListItem,
    BagListTotal,
    BtnClose
  },

  computed: {
    ...mapState("bag", ["bag"]),
    ...mapGetters("bag", ["totalPrice"])
  },

  methods: {
    closeBag() {
      this.$parent.$parent.bagListDropdownIsOpen = false;
    }
  }
};
</script>
