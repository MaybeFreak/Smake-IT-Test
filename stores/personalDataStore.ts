import { OnFetchErrorContext } from "@vueuse/core";
import { _AsyncData } from "nuxt/dist/app/composables/asyncData";
import { defineStore } from "pinia";
import { OrderErrorResponse, orderErrorResSchema } from "~/schemas/apiSchemas";
import { useToastStore } from "./toastStore";

export const usePersonalDataStore = defineStore("personalData", () => {
  const formFunctions = useFormFunctionality<["name", "address"]>({
    name: {
      label: "Name",
      type: "text",
      placeholder: "Enter your name",
    },
    address: {
      label: "Address",
      type: "text",
      placeholder: "Enter your address",
    },
  });

  async function submitOrder() {
    formFunctions.resetAllFieldErrors();
    formFunctions.setAllFieldsAsTouched();

    let res = null;
    res = await useFetch("/api/order", {
      method: "POST",
      body: {
        name: formFunctions.fields.value.name.value,
        address: formFunctions.fields.value.address.value,
      },
    });

    if (res.error.value?.data) {
      const parsedError = orderErrorResSchema.safeParse(res.error.value.data);
      if (parsedError.success) {
        handleSubmitErrors(parsedError.data.errors);
      } else {
        throw new Error("Unknown Order Post Error!");
      }
    }

    if (res && res.data && res.data.value) {
      const router = useRouter();
      await router.push("/order-confirmation");
    }
  }

  function handleSubmitErrors(errors: OrderErrorResponse["errors"]) {
    const toastStore = useToastStore();
    toastStore.triggerNewToast({
      title: "Checkout Error",
      message: "Please check your information",
    });

    Object.entries(errors).forEach(([field, errors]) => {
      // TODO: add validation for request
      formFunctions.setFieldError(
        field as keyof typeof formFunctions.fields.value,
        (errors as string[])[0]
      );
    });
  }

  return {
    ...formFunctions,
    submitOrder,
  };
});
