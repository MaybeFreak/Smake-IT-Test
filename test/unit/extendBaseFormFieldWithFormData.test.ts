import { describe, expect, test } from "vitest";
import extendBaseFormFieldWithFormData from "../../utils/extendBaseFormFieldWithFormData";

describe("extendBaseFormFieldWithFormData", () => {
  test("adds necessary keys and values", () => {
    const extendedTest = extendBaseFormFieldWithFormData<"test">({
      test: {
        label: "Test Label",
        type: "text",
        placeholder: "testing",
      },
    });

    expect(extendedTest).toStrictEqual({
      test: {
        label: "Test Label",
        type: "text",
        placeholder: "testing",
        touched: false,
        value: "",
        error: null,
      },
    });
  });

  test("works correctly with multiple fields", () => {
    const extendedTest = extendBaseFormFieldWithFormData<"test1" | "test2">({
      test1: {
        label: "Test Label 1",
        type: "text",
        placeholder: "testing",
      },
      test2: {
        label: "Test Label 2",
        type: "text",
        placeholder: "testing",
      },
    });

    expect(extendedTest).toStrictEqual({
      test1: {
        label: "Test Label 1",
        type: "text",
        placeholder: "testing",
        touched: false,
        value: "",
        error: null,
      },
      test2: {
        label: "Test Label 2",
        type: "text",
        placeholder: "testing",
        touched: false,
        value: "",
        error: null,
      },
    });
  });
});
