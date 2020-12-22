<template>
  <div
    class="flex justify-between p-4 hover:bg-gray-200 border-b border-gray-200"
  >
    <img
      class="w-16 h-16 mr-3"
      src="../../assets/images/activity_image.jpeg"
      alt="Product"
    />
    <div class="flex-grow">
      <h5 class="text-black font-medium">Bag Product name</h5>
      <p class="mt-1">1 X €3000</p>
    </div>
    <button class="block h-6 w-6">
      <icon-remove
        class="flex-end hover:text-gray-400"
        :class="'text-gray-300'"
      />
    </button>
  </div>
</template>

<script>
import IconRemove from "@/components/icons/IconRemove.vue";

export default {
  name: "BagListItem",

  components: {
    IconRemove
  }
};
</script>
