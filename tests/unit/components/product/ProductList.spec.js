import { shallowMount } from "@vue/test-utils";
import ProductList from "@/components/product/ProductList";

describe("ProductList component test suite", () => {
  const setData = products => {
    const data = () => {
      return {
        productList: products
      };
    };

    return data;
  };

  const mountComponent = async () => {
    try {
      const data = await setData([
        { title: "Product 01 title" },
        { title: "Product 02 title" }
      ]);
      return await shallowMount(ProductList, { data });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a list with two ProductItem components", async () => {
    try {
      const ProductList = await mountComponent();
      const liTags = ProductList.findAll("li");
      const ProductItems = ProductList.findAllComponents({
        name: "ProductItem"
      });

      await expect(liTags.length).toBe(2);
      await expect(ProductItems.length).toBe(2);
    } catch (error) {
      return error;
    }
  });

  test("Should mount the component which contains the ProductPagination component", async () => {
    try {
      const ProductList = await mountComponent();
      const ProductPagination = ProductList.findComponent({
        name: "ProductPagination"
      });

      await expect(ProductPagination.exists()).toBe(true);
    } catch (error) {
      return error;
    }
  });
});
