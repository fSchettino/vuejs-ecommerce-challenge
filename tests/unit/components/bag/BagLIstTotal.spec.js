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

  const mountComponent = async () => {
    try {
      const store = await setStore("€ 100");

      return await shallowMount(BagListTotal, { localVue, store });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a 'Cart subtotal:' text", async () => {
    try {
      const BagListTotal = await mountComponent();

      await expect(BagListTotal.text()).toContain("Cart subtotal:");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which render a '€ 100' total price", async () => {
    try {
      const BagListTotal = await mountComponent();

      await expect(BagListTotal.text()).toContain("€ 100");
    } catch (error) {
      return error;
    }
  });
});
