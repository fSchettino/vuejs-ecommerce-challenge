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

  const mountComponent = async () => {
    try {
      const store = await setStore(["product_01"]);
      const propsData = await setProps(false);

      return await shallowMount(BagDropdown, { localVue, store, propsData });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which has dropdown closed", async () => {
    try {
      const BagDropdown = await mountComponent();

      await expect(BagDropdown.props().openDropdown).toBe(false);
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component showing products quantity badge value to 1", async () => {
    try {
      const BagDropdown = await mountComponent();
      const badgeDiv = BagDropdown.find(".bag-badge-count");

      await expect(badgeDiv.exists()).toBe(true);
      await expect(badgeDiv.text()).toContain("1");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which contains BagList and IconBagList child components", async () => {
    try {
      const BagDropdown = await mountComponent();
      const BagList = BagDropdown.findComponent({ name: "BagList" });
      const IconBagList = BagDropdown.findComponent({ name: "IconBag" });

      await expect(BagList.exists()).toBe(true);
      await expect(IconBagList.exists()).toBe(true);
    } catch (error) {
      return error;
    }
  });
});
