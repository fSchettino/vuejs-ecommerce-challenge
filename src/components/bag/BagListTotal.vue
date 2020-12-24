<template>
  <div class="px-4 py-6">
    <div
      class="flex justify-between border-b-2 border-gray-300 border-dotted pb-3 bag-subtotal"
    >
      <p class="font-bold uppercase">Cart subtotal:</p>
      <p class="font-bold">{{ formattedTotalPrice }}</p>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "BagListTotal",

  computed: {
    ...mapGetters("bag", ["formattedTotalPrice"])
  }
};
</script>
