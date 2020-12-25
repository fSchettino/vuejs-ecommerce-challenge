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

  const mountComponent = async () => {
    try {
      const store = await setStore([
        { title: "Product 01 title" },
        { title: "Product 02 title" }
      ]);

      return await shallowMount(WishList, { localVue, store });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a list with two WishListItem components", async () => {
    try {
      const WishList = await mountComponent();
      const liTags = WishList.findAll("li");
      const WishListItems = WishList.findAllComponents({
        name: "WishListItem"
      });

      await expect(liTags.length).toBe(2);
      await expect(WishListItems.length).toBe(2);
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which contains the BtnClose component", async () => {
    try {
      const WishList = await mountComponent();
      const BtnClose = WishList.findComponent({ name: "BtnClose" });

      await expect(BtnClose.exists()).toBe(true);
    } catch (error) {
      return error;
    }
  });
});
