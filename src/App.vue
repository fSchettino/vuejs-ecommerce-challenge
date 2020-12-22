<template>
  <div id="app" class="flex flex-col min-h-screen justify-between">
    <AppHeader />
    <AppMain />
    <AppFooter />
  </div>
</template>

<script>
import AppHeader from "@/components/pageStructure/AppHeader.vue";
import AppMain from "@/components/pageStructure/AppMain.vue";
import AppFooter from "@/components/pageStructure/AppFooter.vue";

export default {
  name: "App",

  components: {
    AppHeader,
    AppMain,
    AppFooter
  }
};
</script>
