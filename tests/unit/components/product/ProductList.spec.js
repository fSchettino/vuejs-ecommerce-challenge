import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import ProductList from "@/components/product/ProductList";

describe("ProductList component test suite", () => {
  const localVue = createLocalVue();
  localVue.use(Vuex);

  const productsActions = {
    fetchProducts: jest.fn()
  };

  const setStore = () => {
    return new Vuex.Store({
      modules: {
        products: {
          namespaced: true,
          state: {
            limit: 6,
            offset: 0
          },
          actions: productsActions
        }
      }
    });
  };

  const setData = products => {
    const data = () => {
      return {
        productList: products
      };
    };

    return data;
  };

  const mountComponent = () => {
    const store = setStore();
    const data = setData([
      { title: "Product 01 title" },
      { title: "Product 02 title" }
    ]);

    return shallowMount(ProductList, { localVue, store, data });
  };

  test("Should mount the component which render a list with two ProductItem components", () => {
    const ProductList = mountComponent();
    const liTags = ProductList.findAll("li");
    const ProductItems = ProductList.findAllComponents({
      name: "ProductItem"
    });

    expect(liTags.length).toBe(2);
    expect(ProductItems.length).toBe(2);
  });

  test("Should mount the component which contains the ProductPagination component", () => {
    const ProductList = mountComponent();
    const ProductPagination = ProductList.findComponent({
      name: "ProductPagination"
    });

    expect(ProductPagination.exists()).toBe(true);
  });
});
