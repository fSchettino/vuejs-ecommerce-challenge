<template>
  <section class="w-full ">
    <error-message v-if="error" />
    <div v-else>
      <div class="flex flex-col sm:flex-row items-baseline">
        <h2 class="w-full sm:w-auto text-xl text-center sm:text-left mb-4">
          Events in {{ venueName }} ({{ eventsCount }})
        </h2>
        <p
          class="w-full sm:w-auto text-xs text-center sm:text-left mb-4 sm:ml-3"
        >
          Showing items form {{ productRangeStart }} to {{ productRangeEnd }}
        </p>
      </div>
      <product-list @product-list-loaded="updateProductRangeValues" />
    </div>
  </section>
</template>

<script>
import { mapActions, mapState } from "vuex";
import ProductList from "@/components/product/ProductList.vue";
import ErrorMessage from "@/components/commons/ErrorMessage.vue";

export default {
  name: "Products",

  components: {
    ProductList,
    ErrorMessage
  },

  data() {
    return {
      venueName: "",
      eventsCount: null,
      productRangeStart: null,
      productRangeEnd: null
    };
  },

  computed: {
    ...mapState("venue", ["venueInformation", "error"]),
    ...mapState("products", ["offset"])
  },

  async mounted() {
    try {
      await this.getVenueInformation();
      this.venueName = this.venueInformation.city.name;
      this.eventsCount = this.venueInformation.events_count;
      this.$store.commit("products/updateOffset", 0);
      this.updateProductRangeValues();
    } catch (error) {
      this.$store.commit("venue/venueError", error);
    }
  },

  methods: {
    ...mapActions("venue", ["getVenueInformation"]),

    updateProductRangeValues() {
      this.productRangeStart = this.offset + 1;
      this.productRangeEnd = this.offset + 6;
    }
  }
};
</script>
