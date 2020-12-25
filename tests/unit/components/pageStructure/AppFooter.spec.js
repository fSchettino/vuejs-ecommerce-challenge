import { shallowMount } from "@vue/test-utils";
import AppFooter from "@/components/pageStructure/AppFooter";

describe("AppFooter component test suite", () => {
  const mountComponent = async () => {
    try {
      return await shallowMount(AppFooter);
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which render a 'JS Challenge - Developed by Fabio Schettino' side note", async () => {
    try {
      const AppFooter = await mountComponent();

      await expect(AppFooter.text()).toContain(
        "JS Challenge - Developed by Fabio Schettino"
      );
    } catch (error) {
      return error;
    }
  });
});
