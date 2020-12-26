import { shallowMount } from "@vue/test-utils";
import BtnClose from "@/components/commons/BtnClose";

describe("BtnClose component test suite", () => {
  const setProps = labelValue => {
    return {
      label: labelValue
    };
  };

  const mountComponent = () => {
    const propsData = setProps("close test");

    return shallowMount(BtnClose, { propsData });
  };

  test("Should mount the component with 'close test' prop and label", () => {
    const BtnClose = mountComponent();

    expect(BtnClose.props().label).toBe("close test");
    expect(BtnClose.text()).toContain("close test");
  });
});
