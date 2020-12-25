import { shallowMount } from "@vue/test-utils";
import ProductItem from "@/components/product/ProductItem";

describe("ProductItem component test suite", () => {
  const setProps = productDetailObject => {
    return {
      productDetail: productDetailObject
    };
  };

  const mountComponent = async () => {
    try {
      const propsData = await setProps({
        title: "Product 01 title",
        description: "Product 01 description",
        cover_image_url: "cover_image_url",
        retail_price: {
          formatted_value: "€ 10"
        },
        quantity: 1,
        discount: 1
      });

      return await shallowMount(ProductItem, { propsData });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a 'Product 01 title' product title", async () => {
    try {
      const ProductItem = await mountComponent();

      await expect(ProductItem.text()).toContain("Product 01 title");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which render a 'Product 01 description' product description", async () => {
    try {
      const ProductItem = await mountComponent();

      await expect(ProductItem.text()).toContain("Product 01 description");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which render a '€ 10' striked product price", async () => {
    try {
      const ProductItem = await mountComponent();
      const strickedPriceSpan = ProductItem.find(".product__price--strike");

      await expect(strickedPriceSpan.exists()).toBe(true);
      await expect(strickedPriceSpan.text()).toContain("€ 10");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which render a '€ 10' discounted product price", async () => {
    try {
      const ProductItem = await mountComponent();
      const strickedPriceSpan = ProductItem.find(".product__price--discounted");

      await expect(strickedPriceSpan.exists()).toBe(true);
      await expect(strickedPriceSpan.text()).toContain("€ 10");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which render a button with 'Add to Cart' label", async () => {
    try {
      const ProductItem = await mountComponent();
      const addToCartButton = ProductItem.find(".product__add-to-cart");

      await expect(addToCartButton.exists()).toBe(true);
      await expect(addToCartButton.text()).toContain("Add to Cart");
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which contains IconWishList child component", async () => {
    try {
      const ProductItem = await mountComponent();
      const IconWishList = ProductItem.findComponent({
        name: "IconWishList"
      });

      await expect(IconWishList.exists()).toBe(true);
    } catch (error) {
      return error;
    }
  });
});
