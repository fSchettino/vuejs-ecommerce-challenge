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

  const mountComponent = () => {
    const store = setStore([
      { title: "Product 01 title" },
      { title: "Product 02 title" }
    ]);

    return shallowMount(BagList, { localVue, store });
  };

  test("Should mount the component which render a list with two BagListItem components", () => {
    const BagList = mountComponent();
    const liTags = BagList.findAll("li");
    const BagListItems = BagList.findAllComponents({ name: "BagListItem" });

    expect(liTags.length).toBe(2);
    expect(BagListItems.length).toBe(2);
  });

  test("Should mount the component which contains the BagListTotal and BtnClose components", () => {
    const BagList = mountComponent();
    const BagListTotal = BagList.findComponent({ name: "BagListTotal" });
    const BtnClose = BagList.findComponent({ name: "BtnClose" });

    expect(BagListTotal.exists()).toBe(true);
    expect(BtnClose.exists()).toBe(true);
  });
});
