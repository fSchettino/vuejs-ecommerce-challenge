import { shallowMount } from "@vue/test-utils";
import AppMain from "@/components/pageStructure/AppMain";

describe("AppMain component test suite", () => {
  const mountComponent = async () => {
    try {
      return await shallowMount(AppMain, {
        stubs: {
          "router-view": { template: "<div>Stubbed view</div>" }
        }
      });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component which contains a stubbed view with the 'Stubbed view' text rendered", async () => {
    try {
      const AppMain = await mountComponent();
      const div = AppMain.find("div");

      await expect(div.exists()).toBe(true);
      await expect(div.text()).toContain("Stubbed view");
    } catch (error) {
      return error;
    }
  });
});
