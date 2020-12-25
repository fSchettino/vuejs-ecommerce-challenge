<template>
  <div>
    <nav class="pagination">
      <paginate
        :page-count="pages"
        :page-range="dynamicPageRange"
        :click-handler="updateOffset"
        :container-class="'pagination__list'"
        :page-class="'pagination__item'"
        :prev-link-class="'arrow-left'"
        :next-link-class="'arrow-right'"
      />
    </nav>
  </div>
</template>

<script>
import { mapActions, mapState } from "vuex";

export default {
  name: "ProductPagination",

  data() {
    return {
      productsPerPage: 6,
      pages: 0
    };
  },

  computed: {
    ...mapState("venue", ["venueEventsCount"]),

    dynamicPageRange() {
      return document.body.clientWidth > 480 ? 4 : 2;
    }
  },

  async mounted() {
    await this.getVenueInformation();
    this.pages = Math.ceil(this.venueEventsCount / this.productsPerPage);
  },

  methods: {
    ...mapActions("venue", ["getVenueInformation"]),

    updateOffset(pageNum) {
      const offset = (pageNum - 1) * this.productsPerPage;
      this.$store.commit("products/updateOffset", offset);
      this.$emit("offset-updated");
    }
  }
};
</script>
