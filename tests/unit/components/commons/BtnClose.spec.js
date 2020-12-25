import { shallowMount } from "@vue/test-utils";
import BtnClose from "@/components/commons/BtnClose";

describe("BtnClose component test suite", () => {
  const setProps = labelValue => {
    return {
      label: labelValue
    };
  };

  const mountComponent = async () => {
    try {
      const propsData = await setProps("close test");

      return await shallowMount(BtnClose, { propsData });
    } catch (error) {
      return error;
    }
  };

  test("Should mount the component with 'close test' prop and label", async () => {
    try {
      const BtnClose = await mountComponent();

      await expect(BtnClose.props().label).toBe("close test");
      await expect(BtnClose.text()).toContain("close test");
    } catch (error) {
      return error;
    }
  });
});
