import { BaseFormField, FormFields } from "~/types/utils/useFormFunctionality";

export default function buildFormFieldData(
  formFields: BaseFormField[]
): FormFields {
  return formFields.map(({ name, label, type, placeholder }) => ({
    name,
    label,
    type,
    placeholder,
    touched: false,
    value: null,
    error: null,
  }));
}
