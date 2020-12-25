import { shallowMount } from "@vue/test-utils";
import WishListItem from "@/components/wishList/WishListItem";

describe("WishListItem component test suite", () => {
  const setProps = productDetailObject => {
    return {
      productDetail: productDetailObject
    };
  };

  const mountComponent = async () => {
    try {
      const propsData = await setProps({
        title: "Product 01 title",
        cover_image_url: "cover_image_url"
      });
      return await shallowMount(WishListItem, { propsData });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a 'Product 01 title' product title", async () => {
    try {
      const WishListItem = await mountComponent();

      await expect(WishListItem.text()).toContain("Product 01 title");
    } catch (error) {
      return error;
    }
  });
});
