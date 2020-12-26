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

  const mountComponent = () => {
    const store = setStore(["product_01"]);
    const propsData = setProps(false);

    return shallowMount(WishListDropdown, {
      localVue,
      store,
      propsData
    });
  };

  test("Should mount the component which has dropdown closed", () => {
    const WishListDropdown = mountComponent();

    expect(WishListDropdown.props().openDropdown).toBe(false);
  });

  test("Should mount the component showing products quantity badge value to 1", () => {
    const WishListDropdown = mountComponent();
    const badgeDiv = WishListDropdown.find(".bag-badge-count");

    expect(badgeDiv.exists()).toBe(true);
    expect(badgeDiv.text()).toContain("1");
  });

  test("Should mount the component which contains WishListList and IconWishList child components", () => {
    const WishListDropdown = mountComponent();
    const WishList = WishListDropdown.findComponent({ name: "WishList" });
    const IconWishList = WishListDropdown.findComponent({
      name: "IconWishList"
    });

    expect(WishList.exists()).toBe(true);
    expect(IconWishList.exists()).toBe(true);
  });
});
