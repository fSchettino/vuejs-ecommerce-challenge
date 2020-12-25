<template>
  <section class="w-full ">
    <div class="flex flex-col sm:flex-row items-baseline">
      <h2 class="w-full sm:w-auto text-xl text-center sm:text-left mb-4">
        Events in {{ venueName }} ({{ eventsCount }})
      </h2>
      <p class="w-full sm:w-auto text-xs text-center sm:text-left mb-4 sm:ml-3">
        Showing items form {{ productRangeStart }} to {{ productRangeEnd }}
      </p>
    </div>
    <product-list @product-list-loaded="updateProductRangeValues" />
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
      eventsCount: null,
      productRangeStart: null,
      productRangeEnd: null
    };
  },

  computed: {
    ...mapState("venue", ["venueInformation"]),
    ...mapState("products", ["offset"])
  },

  async mounted() {
    await this.getVenueInformation();
    this.venueName = this.venueInformation.city.name;
    this.eventsCount = this.venueInformation.events_count;

    this.$store.commit("products/updateOffset", 0);
    this.updateProductRangeValues();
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
