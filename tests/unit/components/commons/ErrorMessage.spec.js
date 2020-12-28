import { shallowMount } from "@vue/test-utils";
import ErrorMessage from "@/components/commons/ErrorMessage";

describe("ErrorMessage component test suite", () => {
  const setProps = (titleValue, bodyValue) => {
    return {
      title: titleValue,
      body: bodyValue
    };
  };

  const mountComponent = () => {
    const propsData = setProps(
      "Error message title test",
      "Error message body test"
    );

    return shallowMount(ErrorMessage, { propsData });
  };

  test("Should mount the component with porvided custom title and body message", () => {
    const BtnClose = mountComponent();

    expect(BtnClose.props().title).toBe("Error message title test");
    expect(BtnClose.text()).toContain("Error message title test");
    expect(BtnClose.props().body).toBe("Error message body test");
    expect(BtnClose.text()).toContain("Error message body test");
  });
});
