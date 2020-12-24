<template>
  <section class="w-full ">
    <div class="flex flex-col sm:flex-row items-baseline">
      <p class="w-full sm:w-auto text-xl text-center sm:text-left mb-4">
        Events in {{ venueName }} ({{ eventsCount }})
      </p>
      <p class="w-full sm:w-auto text-xs text-center sm:text-left mb-4 sm:ml-3">
        Showing items form START to END)
      </p>
    </div>
    <product-list />
  </section>
</template>

<script>
import { mapActions, mapState } from "vuex";
import ProductList from "../components/product/ProductList.vue";

export default {
  name: "Products",

  components: {
    ProductList
  },

  data() {
    return {
      venueName: "",
      eventsCount: null
    };
  },

  computed: {
    ...mapState("venue", ["venueInformation"])
  },

  methods: {
    ...mapActions("venue", ["getVenueInformation"])
  },

  async mounted() {
    await this.getVenueInformation();
    this.venueName = this.venueInformation.city.name;
    this.eventsCount = this.venueInformation.events_count;
  }
};
</script>
