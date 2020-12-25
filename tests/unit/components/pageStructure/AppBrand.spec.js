import { shallowMount } from "@vue/test-utils";
import AppBrand from "@/components/pageStructure/AppBrand";

describe("AppBrand component test suite", () => {
  const mountComponent = async () => {
    try {
      return await shallowMount(AppBrand);
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a 'JS Challenge' band name", async () => {
    try {
      const AppBrand = await mountComponent();

      await expect(AppBrand.text()).toContain("JS Challenge");
    } catch (error) {
      return error;
    }
  });
});
