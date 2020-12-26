import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import ProductPagination from "@/components/product/ProductPagination";
import Paginate from "vuejs-paginate";

describe("ProductPagination component test suite", () => {
  const localVue = createLocalVue();
  localVue.use(Vuex);

  const venueActions = {
    getVenueInformation: jest.fn()
  };

  const setStore = () => {
    return new Vuex.Store({
      modules: {
        products: {
          namespaced: true,
          state: {
            products: []
          }
        },
        venue: {
          namespaced: true,
          actions: venueActions
        }
      }
    });
  };

  const setData = (productsPerPageValue, pagesValue) => {
    const data = () => {
      return {
        productsPerPage: productsPerPageValue,
        pages: pagesValue
      };
    };

    return data;
  };

  const setStubs = () => {
    return {
      paginate: Paginate
    };
  };

  const mountComponent = () => {
    const store = setStore();
    const data = setData(6, 2);
    const stubs = setStubs();

    return shallowMount(ProductPagination, {
      localVue,
      store,
      data,
      stubs
    });
  };

  test("Should mount the component which render a list with four items (Prev and Next buttons, and two pages)", () => {
    const ProductPagination = mountComponent();
    const liTags = ProductPagination.findAll("li");

    expect(liTags.length).toBe(4);
    expect(ProductPagination.text()).toContain("Prev");
    expect(ProductPagination.text()).toContain("Nex");
    expect(ProductPagination.text()).toContain("1");
    expect(ProductPagination.text()).toContain("2");
  });

  test("Mounted ProductPagination component should have svg icons classes applied to Prev and Next anchor tags list items", () => {
    const ProductPagination = mountComponent();
    const prevButton = ProductPagination.find(".arrow-left");
    const nextButton = ProductPagination.find(".arrow-right");

    expect(prevButton.exists()).toBe(true);
    expect(prevButton.text()).toContain("Prev");
    expect(nextButton.exists()).toBe(true);
    expect(nextButton.text()).toContain("Nex");
  });
});
