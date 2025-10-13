import { BaseFormField, FormField } from "~/types/utils/useFormFunctionality";

export default function useFormFunctionality<
  FieldKeys extends readonly string[]
>(formFields: Record<FieldKeys[number], BaseFormField>) {
  const formData = extendBaseFormFieldWithFormData(formFields);
  const fields = ref(formData) as Ref<Record<FieldKeys[number], FormField>>;

  function setFieldValue(fieldName: FieldKeys[number], value: string) {
    fields.value[fieldName].value = value;
  }

  function setFieldTouched(fieldName: FieldKeys[number], touched: boolean) {
    fields.value[fieldName].touched = touched;
  }

  function setFieldError(fieldName: FieldKeys[number], error: string | null) {
    fields.value[fieldName].error = error;
  }

  const hasErrors = computed(() => {
    return Object.values<FormField>(fields.value).some(
      (field) => field.error !== null
    );
  });

  function setAllFieldsAsTouched() {
    Object.keys(fields.value).forEach((field) =>
      setFieldTouched(field as FieldKeys[number], true)
    );
  }

  function resetAllFieldErrors() {
    Object.keys(fields.value).forEach((field) =>
      setFieldError(field as FieldKeys[number], null)
    );
  }

  function resetForm() {
    fields.value = extendBaseFormFieldWithFormData(formFields);
  }

  return {
    fields,
    setFieldValue,
    setFieldTouched,
    setFieldError,
    hasErrors,
    setAllFieldsAsTouched,
    resetAllFieldErrors,
    resetForm,
  };
}
