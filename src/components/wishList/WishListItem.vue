<template>
  <div
    class="flex justify-between p-4 hover:bg-gray-200 border-b border-gray-200"
  >
    <img
      class="w-16 h-16 mr-3"
      src="../../assets/images/activity_image.jpeg"
      alt="Product"
    />
    <h5 class="flex-grow text-black font-medium">Bag Product name</h5>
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
  name: "WishListItem",

  components: {
    IconRemove
  }
};
</script>
