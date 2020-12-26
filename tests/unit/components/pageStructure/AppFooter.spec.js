import { shallowMount } from "@vue/test-utils";
import AppFooter from "@/components/pageStructure/AppFooter";

describe("AppFooter component test suite", () => {
  const mountComponent = () => {
    return shallowMount(AppFooter);
  };

  test("Should mount the component which render a 'JS Challenge - Developed by Fabio Schettino' side note", () => {
    const AppFooter = mountComponent();

    expect(AppFooter.text()).toContain(
      "JS Challenge - Developed by Fabio Schettino"
    );
  });
});
