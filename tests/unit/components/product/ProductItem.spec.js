import { shallowMount } from "@vue/test-utils";
import ProductItem from "@/components/product/ProductItem";

describe("ProductItem component test suite", () => {
  const setProps = productDetailObject => {
    return {
      productDetail: productDetailObject
    };
  };

  const mountComponent = () => {
    const propsData = setProps({
      title: "Product 01 title",
      description: "Product 01 description",
      cover_image_url: "cover_image_url",
      retail_price: {
        formatted_value: "€ 10"
      },
      quantity: 1,
      discount: 1
    });

    return shallowMount(ProductItem, { propsData });
  };

  test("Should mount the component which render a 'Product 01 title' product title", () => {
    const ProductItem = mountComponent();

    expect(ProductItem.text()).toContain("Product 01 title");
  });

  test("Should mount the component which render a 'Product 01 description' product description", () => {
    const ProductItem = mountComponent();

    expect(ProductItem.text()).toContain("Product 01 description");
  });

  test("Should mount the component which render a '€ 10' striked product price", () => {
    const ProductItem = mountComponent();
    const strickedPriceSpan = ProductItem.find(".product__price--strike");

    expect(strickedPriceSpan.exists()).toBe(true);
    expect(strickedPriceSpan.text()).toContain("€ 10");
  });

  test("Should mount the component which render a '€ 10' discounted product price", () => {
    const ProductItem = mountComponent();
    const strickedPriceSpan = ProductItem.find(".product__price--discounted");

    expect(strickedPriceSpan.exists()).toBe(true);
    expect(strickedPriceSpan.text()).toContain("€ 10");
  });

  test("Should mount the component which render a button with 'Add to Cart' label", () => {
    const ProductItem = mountComponent();
    const addToCartButton = ProductItem.find(".product__add-to-cart");

    expect(addToCartButton.exists()).toBe(true);
    expect(addToCartButton.text()).toContain("Add to Cart");
  });

  test("Should mount the component which contains IconWishList child component", () => {
    const ProductItem = mountComponent();
    const IconWishList = ProductItem.findComponent({
      name: "IconWishList"
    });

    expect(IconWishList.exists()).toBe(true);
  });
});
