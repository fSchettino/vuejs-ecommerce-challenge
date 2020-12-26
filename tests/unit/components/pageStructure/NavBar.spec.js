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

  const mountComponentWithStoreData = () => {
    const store = setStore(100, "€ 100", ["product_01"]);

    return shallowMount(NavBar, { localVue, store });
  };

  const mountComponentWithoutStoreData = () => {
    const store = setStore(0, "", []);

    return shallowMount(NavBar, { localVue, store });
  };

  test("Should mount the component which contains the bag and wishlist dropdown components", () => {
    const NavBar = mountComponentWithStoreData();
    const Bag = NavBar.findComponent({ name: "BagDropdown" });
    const WishList = NavBar.findComponent({ name: "WishListDropdown" });

    expect(Bag.exists()).toBe(true);
    expect(WishList.exists()).toBe(true);
  });

  test("Should mount the component which does not contain the bag and wishlist dropdown components", () => {
    const NavBar = mountComponentWithoutStoreData();
    const Bag = NavBar.findComponent({ name: "BagDropdown" });
    const WishList = NavBar.findComponent({ name: "WishListDropdown" });

    expect(Bag.exists()).toBe(false);
    expect(WishList.exists()).toBe(false);
  });
});
