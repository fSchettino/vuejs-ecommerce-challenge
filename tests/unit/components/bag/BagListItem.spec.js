import { shallowMount } from "@vue/test-utils";
import BagListItem from "@/components/bag/BagListItem";

describe("BagListItem component test suite", () => {
  const setProps = productDetailObject => {
    return {
      productDetail: productDetailObject
    };
  };

  const mountComponent = () => {
    const propsData = setProps({
      title: "Product 01 title",
      cover_image_url: "cover_image_url",
      retail_price: {
        formatted_value: "€ 10"
      },
      quantity: 1
    });

    return shallowMount(BagListItem, { propsData });
  };

  test("Should mount the component which render a 'Product 01 title' product title", () => {
    const BagListItem = mountComponent();

    expect(BagListItem.text()).toContain("Product 01 title");
  });

  test("Should mount the component which render a '1 X' product quantity", () => {
    const BagListItem = mountComponent();

    expect(BagListItem.text()).toContain("1 X");
  });

  test("Should mount the component which render a '€ 10' product price", () => {
    const BagListItem = mountComponent();

    expect(BagListItem.text()).toContain("1 X");
  });
});
