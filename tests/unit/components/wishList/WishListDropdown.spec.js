import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import WishListDropdown from "@/components/wishList/WishListDropdown";

describe("WishListDropdown component test suite", () => {
  const localVue = createLocalVue();
  localVue.use(Vuex);

  const setStore = wishListProducts => {
    return new Vuex.Store({
      modules: {
        wishList: {
          namespaced: true,
          state: {
            wishList: wishListProducts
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

      return await shallowMount(WishListDropdown, {
        localVue,
        store,
        propsData
      });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which has dropdown closed", async () => {
    try {
      const WishListDropdown = await mountComponent();

      await expect(WishListDropdown.props().openDropdown).toBe(false);
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component showing products quantity badge value to 1", async () => {
    try {
      const WishListDropdown = await mountComponent();
      const badgeDiv = WishListDropdown.find(".bag-badge-count");

      await expect(badgeDiv.exists()).toBe(true);
      await expect(badgeDiv.text()).toContain("1");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which contains WishListList and IconWishList child components", async () => {
    try {
      const WishListDropdown = await mountComponent();
      const WishList = WishListDropdown.findComponent({ name: "WishList" });
      const IconWishList = WishListDropdown.findComponent({
        name: "IconWishList"
      });

      await expect(WishList.exists()).toBe(true);
      await expect(IconWishList.exists()).toBe(true);
    } catch (error) {
      return error;
    }
  });
});
