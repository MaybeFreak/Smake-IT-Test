import { BaseFormField, FormFields } from "~/types/utils/useFormFunctionality";

export default function useFormFunctionality(formFields: BaseFormField[]) {
  const fieldData = buildFormFieldData(formFields);

  const fields = ref(fieldData);
  function setFieldValue(fieldName: FormFields[number]["name"], value: any) {
    const field = fields.value.find((f) => f.name === fieldName);
    if (field) {
      (field as any).value = value;
      // validateField(fieldName); // Client side validation on input
    }
  }

  function setFieldTouched(
    fieldName: FormFields[number]["name"],
    touched: boolean
  ) {
    const field = fields.value.find((f) => f.name === fieldName);
    if (field) {
      (field as any).touched = touched;
      // validateField(fieldName); // Client side validation on blur
    }
  }

  function validateField(fieldName: FormFields[number]["name"]) {
    const field = formFields.find((f) => f.name === fieldName);
    if (field && field.validator) {
      try {
        field.validator(fields.value.find((f) => f.name === fieldName)?.value);
        setFieldError(fieldName, null);
      } catch (error) {
        setFieldError(fieldName, (error as Error).message);
        return false;
      }
    }
    return true;
  }

  function setFieldError(
    fieldName: FormFields[number]["name"],
    error: string | null
  ) {
    const field = fields.value.find((f) => f.name === fieldName);
    if (field) {
      (field as any).error = error;
    }
  }

  const hasErrors = computed(() => {
    return fields.value.some((field) => field.error !== null);
  });

  function resetForm() {
    fields.value = buildFormFieldData(formFields);
  }

  return {
    fields,
    setFieldValue,
    setFieldTouched,
    validateField,
    setFieldError,
    hasErrors,
    resetForm,
  };
}
