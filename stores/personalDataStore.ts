import { defineStore } from "pinia";

export const usePersonalDataStore = defineStore("personalData", () => {
  const formFunctions = useFormFunctionality([
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter your name",
      validator: (v) => {
        if (!v) throw new Error("Name is required");
        if (v.length < 2) throw new Error("Name must be at least 2 characters");
        return true;
      },
    },
    {
      name: "address",
      label: "Address",
      type: "text",
      placeholder: "Enter your address",
      validator: (v) => {
        if (!v) throw new Error("Address is required");
        if (v.length < 4)
          throw new Error("Address must be at least 4 characters");
        return true;
      },
    },
  ]);

  async function submitOrder() {
    formFunctions.fields.value.forEach((field) => {
      formFunctions.setFieldTouched(field.name, true);
    });

    formFunctions.fields.value.forEach((field) => {
      formFunctions.setFieldError(field.name, null);
    });

    let res = null;
    res = await useFetch("/api/order", {
      method: "POST",
      body: {
        name: formFunctions.fields.value.find((f) => f.name === "name")?.value,
        address: formFunctions.fields.value.find((f) => f.name === "address")
          ?.value,
      },
    });

    if (res.error.value?.data?.errors) {
      Object.entries(res.error.value?.data.errors).forEach(([field, error]) => {
        formFunctions.setFieldError(field, (error as string[])[0]);
      });
    }

    if (res && res.data && res.data.value) {
      console.log("Order submitted successfully:", res.data.value);
      const router = useRouter();
      await router.push("/order-confirmation");
    }
  }

  return {
    ...formFunctions,
    submitOrder,
  };
});
