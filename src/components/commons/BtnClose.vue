<template>
  <div class="grid justify-items-center">
    <button
      class="button button-round uppercase w-max px-6 py-2 mx-4 mb-6 hover:text-white hover:bg-gray-600"
      @click="$emit('close')"
    >
      {{ label }}
    </button>
  </div>
</template>

<script>
export default {
  name: "BtnClose",

  props: {
    label: {
      type: String,
      default: "close"
    }
  }
};
</script>
