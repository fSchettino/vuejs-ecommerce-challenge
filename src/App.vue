<template>
  <div id="app" class="flex flex-col min-h-screen justify-between">
    <loading-overlay :active.sync="loading" color="#F54B5E" />
    <AppHeader />
    <AppMain />
    <AppFooter />
  </div>
</template>

<script>
import { mapState } from "vuex";
import AppHeader from "@/components/pageStructure/AppHeader.vue";
import AppMain from "@/components/pageStructure/AppMain.vue";
import AppFooter from "@/components/pageStructure/AppFooter.vue";
import LoadingOverlay from "vue-loading-overlay";
import "vue-loading-overlay/dist/vue-loading.css";

export default {
  name: "App",

  components: {
    LoadingOverlay,
    AppHeader,
    AppMain,
    AppFooter
  },

  computed: {
    ...mapState(["loading"])
  }
};
</script>
