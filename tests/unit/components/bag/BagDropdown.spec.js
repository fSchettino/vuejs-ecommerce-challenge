import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import BagDropdown from "@/components/bag/BagDropdown";

describe("BagDropdown component test suite", () => {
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

  const setProps = openDropdownValue => {
    return {
      openDropdown: openDropdownValue
    };
  };

  const mountComponent = () => {
    const store = setStore(["product_01"]);
    const propsData = setProps(false);

    return shallowMount(BagDropdown, { localVue, store, propsData });
  };

  test("Should mount the component which has dropdown closed", () => {
    const BagDropdown = mountComponent();

    expect(BagDropdown.props().openDropdown).toBe(false);
  });

  test("Should mount the component showing products quantity badge value to 1", () => {
    const BagDropdown = mountComponent();
    const badgeDiv = BagDropdown.find(".bag-badge-count");

    expect(badgeDiv.exists()).toBe(true);
    expect(badgeDiv.text()).toContain("1");
  });

  test("Should mount the component which contains BagList and IconBagList child components", () => {
    const BagDropdown = mountComponent();
    const BagList = BagDropdown.findComponent({ name: "BagList" });
    const IconBagList = BagDropdown.findComponent({ name: "IconBag" });

    expect(BagList.exists()).toBe(true);
    expect(IconBagList.exists()).toBe(true);
  });
});
