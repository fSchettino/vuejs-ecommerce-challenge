<template>
  <div class="grid justify-items-center my-10">
    <icon-sad-face class=" text-red-400" />
    <p class="mt-5 text-lg text-center font-bold" v-html="title" />
    <p class="mt-5 text-sm text-center" v-html="body" />
  </div>
</template>

<script>
import IconSadFace from "@/components/icons/IconSadFace.vue";

export default {
  name: "ErrorMessage",

  components: {
    IconSadFace
  },

  props: {
    title: {
      type: String,
      default: "Something gone wrong!"
    },
    body: {
      type: String,
      default: `
        If you are a Windows user maybe it sound familiar but this is not the case.<br><br>
        The first thing I would do is to check if the <strong>.env.example</strong> file has been renamed to <strong>.env</strong> and then restart.<br><br>
        The second one, if you are running the production build, would be close any other application browser tab and restart.<br><br>
        The third one would be delete IndexedDB storage and restart.<br><br>
        I apologize for the inconvenience.
      `
    }
  }
};
</script>

<style scoped>
.pre-formatted {
  white-space: pre;
}
</style>
