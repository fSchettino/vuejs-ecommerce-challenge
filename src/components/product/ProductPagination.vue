<template>
  <nav class="pagination">
    <ul class="pagination__list">
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          <arrow-left />
        </a>
      </li>
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          1
        </a>
      </li>
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          2
        </a>
      </li>
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          3
        </a>
      </li>
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          ...
        </a>
      </li>
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          10
        </a>
      </li>
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          <arrow-right />
        </a>
      </li>
    </ul>
  </nav>
</template>

<script>
import ArrowLeft from "@/components/icons/ArrowLeft.vue";
import ArrowRight from "@/components/icons/ArrowRight.vue";

export default {
  name: "ProductPagination",

  components: {
    ArrowLeft,
    ArrowRight
  }
};
</script>
