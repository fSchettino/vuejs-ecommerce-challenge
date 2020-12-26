import { shallowMount } from "@vue/test-utils";
import WishListItem from "@/components/wishList/WishListItem";

describe("WishListItem component test suite", () => {
  const setProps = productDetailObject => {
    return {
      productDetail: productDetailObject
    };
  };

  const mountComponent = () => {
    const propsData = setProps({
      title: "Product 01 title",
      cover_image_url: "cover_image_url"
    });
    return shallowMount(WishListItem, { propsData });
  };

  test("Should mount the component which render a 'Product 01 title' product title", () => {
    const WishListItem = mountComponent();

    expect(WishListItem.text()).toContain("Product 01 title");
  });
});
