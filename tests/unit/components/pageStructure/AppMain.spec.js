import { shallowMount } from "@vue/test-utils";
import AppMain from "@/components/pageStructure/AppMain";

describe("AppMain component test suite", () => {
  const mountComponent = () => {
    return shallowMount(AppMain, {
      stubs: {
        "router-view": { template: "<div>Stubbed view</div>" }
      }
    });
  };

  test("Should mount the component which contains a stubbed view with the 'Stubbed view' text rendered", () => {
    const AppMain = mountComponent();
    const div = AppMain.find("div");

    expect(div.exists()).toBe(true);
    expect(div.text()).toContain("Stubbed view");
  });
});
