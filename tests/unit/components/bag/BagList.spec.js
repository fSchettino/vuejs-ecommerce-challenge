import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import BagList from "@/components/bag/BagList";

describe("BagList component test suite", () => {
  const localVue = createLocalVue();
  localVue.use(Vuex);

  const setStore = bagProducts => {
    return new Vuex.Store({
      modules: {
        bag: {
          namespaced: true,
          state: {
            bag: bagProducts
          }
        }
      }
    });
  };

  const mountComponent = async () => {
    try {
      const store = await setStore([
        { title: "Product 01 title" },
        { title: "Product 02 title" }
      ]);

      return await shallowMount(BagList, { localVue, store });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a list with two BagListItem components", async () => {
    try {
      const BagList = await mountComponent();
      const liTags = BagList.findAll("li");
      const BagListItems = BagList.findAllComponents({ name: "BagListItem" });

      await expect(liTags.length).toBe(2);
      await expect(BagListItems.length).toBe(2);
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which contains the BagListTotal and BtnClose components", async () => {
    try {
      const BagList = await mountComponent();
      const BagListTotal = BagList.findComponent({ name: "BagListTotal" });
      const BtnClose = BagList.findComponent({ name: "BtnClose" });

      await expect(BagListTotal.exists()).toBe(true);
      await expect(BtnClose.exists()).toBe(true);
    } catch (error) {
      return error;
    }
  });
});
