import { createLocalVue, shallowMount } from "@vue/test-utils";
import Vuex from "vuex";
import WishList from "@/components/wishList/WishList";

describe("WishList component test suite", () => {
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

  const mountComponent = () => {
    const store = setStore([
      { title: "Product 01 title" },
      { title: "Product 02 title" }
    ]);

    return shallowMount(WishList, { localVue, store });
  };

  test("Should mount the component which render a list with two WishListItem components", () => {
    const WishList = mountComponent();
    const liTags = WishList.findAll("li");
    const WishListItems = WishList.findAllComponents({
      name: "WishListItem"
    });

    expect(liTags.length).toBe(2);
    expect(WishListItems.length).toBe(2);
  });

  test("Should mount the component which contains the BtnClose component", () => {
    const WishList = mountComponent();
    const BtnClose = WishList.findComponent({ name: "BtnClose" });

    expect(BtnClose.exists()).toBe(true);
  });
});
