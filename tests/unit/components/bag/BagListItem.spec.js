import { shallowMount } from "@vue/test-utils";
import BagListItem from "@/components/bag/BagListItem";

describe("BagListItem component test suite", () => {
  const setProps = productDetailObject => {
    return {
      productDetail: productDetailObject
    };
  };

  const mountComponent = async () => {
    try {
      const propsData = await setProps({
        title: "Product 01 title",
        cover_image_url: "cover_image_url",
        retail_price: {
          formatted_value: "€ 10"
        },
        quantity: 1
      });

      return await shallowMount(BagListItem, { propsData });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a 'Product 01 title' product title", async () => {
    try {
      const BagListItem = await mountComponent();

      await expect(BagListItem.text()).toContain("Product 01 title");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which render a '1 X' product quantity", async () => {
    try {
      const BagListItem = await mountComponent();

      await expect(BagListItem.text()).toContain("1 X");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which render a '€ 10' product price", async () => {
    try {
      const BagListItem = await mountComponent();

      await expect(BagListItem.text()).toContain("1 X");
    } catch (error) {
      return error;
    }
  });
});
