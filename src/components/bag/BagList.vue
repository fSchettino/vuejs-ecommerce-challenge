<template>
  <div class="mt-2 w-64 shadow-lg bg-gray-100">
    <ul>
      <li>
        <bag-list-item />
      </li>
    </ul>
    <bag-list-total />
  </div>
</template>

<script>
import BagListItem from "@/components/bag/BagListItem.vue";
import BagListTotal from "@/components/bag/BagListTotal.vue";

export default {
  name: "BagList",

  components: {
    BagListItem,
    BagListTotal
  }
};
</script>
