<template>
  <nav class="pagination">
    <ul class="pagination__list">
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          <icon-arrow-left />
        </a>
      </li>
      <li v-for="(page, index) in pages" :key="index" class="pagination__item">
        <a href="#" class="pagination__link">
          {{ page }}
        </a>
      </li>
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          <icon-arrow-right />
        </a>
      </li>
    </ul>
  </nav>
</template>

<script>
import { mapActions, mapState } from "vuex";
import IconArrowLeft from "@/components/icons/IconArrowLeft.vue";
import IconArrowRight from "@/components/icons/IconArrowRight.vue";

export default {
  name: "ProductPagination",

  components: {
    IconArrowLeft,
    IconArrowRight
  },

  data() {
    return {
      productsPerPage: 6,
      pages: 0
    };
  },

  computed: {
    ...mapState("venue", ["venueEventsCount"])
  },

  methods: {
    ...mapActions("venue", ["getVenueInformation"])
  },

  async mounted() {
    await this.getVenueInformation();
    this.pages = Math.ceil(this.venueEventsCount / this.productsPerPage);
  }
};
</script>
