import { shallowMount } from "@vue/test-utils";
import AppHeader from "@/components/pageStructure/AppHeader";

describe("AppHeader component test suite", () => {
  const mountComponent = () => {
    return shallowMount(AppHeader);
  };

  test("Should mount the component which contains AppBrand and Navbar child components", () => {
    const AppHeader = mountComponent();
    const AppBrand = AppHeader.findComponent({ name: "AppBrand" });
    const NavBar = AppHeader.findComponent({ name: "NavBar" });

    expect(AppBrand.exists()).toBe(true);
    expect(NavBar.exists()).toBe(true);
  });
});
