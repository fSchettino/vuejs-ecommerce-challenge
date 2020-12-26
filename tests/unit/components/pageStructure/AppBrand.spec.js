import { shallowMount } from "@vue/test-utils";
import AppBrand from "@/components/pageStructure/AppBrand";

describe("AppBrand component test suite", () => {
  const mountComponent = () => {
    return shallowMount(AppBrand);
  };

  test("Should mount the component which render a 'JS Challenge' band name", () => {
    const AppBrand = mountComponent();

    expect(AppBrand.text()).toContain("JS Challenge");
  });
});
