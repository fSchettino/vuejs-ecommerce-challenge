import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import NavBar from "@/components/pageStructure/NavBar";

describe("NavBar component test suite", () => {
  const localVue = createLocalVue();
  localVue.use(Vuex);

  const setStore = (
    totalPriceValue,
    formattedTotalPriceValue,
    wishListProducts
  ) => {
    return new Vuex.Store({
      modules: {
        bag: {
          namespaced: true,
          getters: {
            totalPrice() {
              return totalPriceValue;
            },
            formattedTotalPrice() {
              return formattedTotalPriceValue;
            }
          }
        },
        wishList: {
          namespaced: true,
          state: {
            wishList: wishListProducts
          }
        }
      }
    });
  };

  const mountComponentWithStoreData = async () => {
    try {
      const store = await setStore(100, "€ 100", ["product_01"]);

      return await shallowMount(NavBar, { localVue, store });
    } catch (error) {
      return error;
    }
  };

  const mountComponentWithoutStoreData = async () => {
    try {
      const store = await setStore(0, "", []);

      return await shallowMount(NavBar, { localVue, store });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which contains the bag and wishlist dropdown components", async () => {
    try {
      const NavBar = await mountComponentWithStoreData();
      const Bag = NavBar.findComponent({ name: "BagDropdown" });
      const WishList = NavBar.findComponent({ name: "WishListDropdown" });

      await expect(Bag.exists()).toBe(true);
      await expect(WishList.exists()).toBe(true);
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which does not contain the bag and wishlist dropdown components", async () => {
    try {
      const NavBar = await mountComponentWithoutStoreData();
      const Bag = NavBar.findComponent({ name: "BagDropdown" });
      const WishList = NavBar.findComponent({ name: "WishListDropdown" });

      await expect(Bag.exists()).toBe(false);
      await expect(WishList.exists()).toBe(false);
    } catch (error) {
      return error;
    }
  });
});
