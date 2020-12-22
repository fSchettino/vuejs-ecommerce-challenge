<template>
  <nav class="pagination">
    <ul class="pagination__list">
      <li class="pagination__item">
        <a href="#" class="pagination__link">
          <icon-arrow-left />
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
          <icon-arrow-right />
        </a>
      </li>
    </ul>
  </nav>
</template>

<script>
import IconArrowLeft from "@/components/icons/IconArrowLeft.vue";
import IconArrowRight from "@/components/icons/IconArrowRight.vue";

export default {
  name: "ProductPagination",

  components: {
    IconArrowLeft,
    IconArrowRight
  }
};
</script>
