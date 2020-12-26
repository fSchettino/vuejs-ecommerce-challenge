import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import BagListTotal from "@/components/bag/BagListTotal";

describe("BagListTotal component test suite", () => {
  const localVue = createLocalVue();
  localVue.use(Vuex);

  const setStore = formattedTotalPriceValue => {
    return new Vuex.Store({
      modules: {
        bag: {
          namespaced: true,
          getters: {
            formattedTotalPrice() {
              return formattedTotalPriceValue;
            }
          }
        }
      }
    });
  };

  const mountComponent = () => {
    const store = setStore("€ 100");

    return shallowMount(BagListTotal, { localVue, store });
  };

  test("Should mount the component which render a 'Cart subtotal:' text", () => {
    const BagListTotal = mountComponent();

    expect(BagListTotal.text()).toContain("Cart subtotal:");
  });

  test("Should mount the component which render a '€ 100' total price", () => {
    const BagListTotal = mountComponent();

    expect(BagListTotal.text()).toContain("€ 100");
  });
});
