import { defineStore } from "pinia";

export const useHeaderStore = defineStore("header", () => {
  const headerTitle = ref("Design your Shirt");

  return {
    headerTitle,
  };
});
