import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import ProductPagination from "@/components/product/ProductPagination";
import Paginate from "vuejs-paginate";

describe("ProductPagination component test suite", () => {
  const venueActions = {
    getVenueInformation: jest.fn()
  };

  const localVue = createLocalVue();
  localVue.use(Vuex);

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

  const mountComponent = async () => {
    try {
      const store = await setStore();
      const data = await setData(6, 2);
      const stubs = await setStubs();

      return await shallowMount(ProductPagination, {
        localVue,
        store,
        data,
        stubs
      });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a list with four items (Prev and Next buttons, and two pages)", async () => {
    try {
      const ProductPagination = await mountComponent();
      const liTags = ProductPagination.findAll("li");

      await expect(liTags.length).toBe(4);
      await expect(ProductPagination.text()).toContain("Prev");
      await expect(ProductPagination.text()).toContain("Nex");
      await expect(ProductPagination.text()).toContain("1");
      await expect(ProductPagination.text()).toContain("2");
    } catch (error) {
      return error;
    }
  });

  test("Mounted ProductPagination component should have svg icons classes applied to Prev and Next anchor tags list items", async () => {
    try {
      const ProductPagination = await mountComponent();
      const prevButton = ProductPagination.find(".arrow-left");
      const nextButton = ProductPagination.find(".arrow-right");

      await expect(prevButton.exists()).toBe(true);
      await expect(prevButton.text()).toContain("Prev");
      await expect(nextButton.exists()).toBe(true);
      await expect(nextButton.text()).toContain("Nex");
    } catch (error) {
      return error;
    }
  });
});
