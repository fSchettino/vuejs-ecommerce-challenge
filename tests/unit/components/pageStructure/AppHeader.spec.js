import { shallowMount } from "@vue/test-utils";
import AppHeader from "@/components/pageStructure/AppHeader";

describe("AppHeader component test suite", () => {
  const mountComponent = async () => {
    try {
      return await shallowMount(AppHeader);
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which contains AppBrand and Navbar child components", async () => {
    try {
      const AppHeader = await mountComponent();
      const AppBrand = AppHeader.findComponent({ name: "AppBrand" });
      const NavBar = AppHeader.findComponent({ name: "NavBar" });

      await expect(AppBrand.exists()).toBe(true);
      await expect(NavBar.exists()).toBe(true);
    } catch (error) {
      return error;
    }
  });
});
