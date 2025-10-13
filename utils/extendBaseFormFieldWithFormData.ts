import { BaseFormField, FormField } from "~/types/utils/useFormFunctionality";

export default function extendBaseFormFieldWithFormData<T extends string>(
  formFields: Record<T, BaseFormField>
): Record<T, FormField> {
  return Object.entries<BaseFormField>(formFields).reduce(
    (acc, [key, field]) => {
      acc[key as T] = {
        ...field,
        touched: false,
        value: "",
        error: null,
      };
      return acc;
    },
    {} as Record<T, FormField>
  );
}
