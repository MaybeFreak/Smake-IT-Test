import { useTimeoutFn } from "@vueuse/core";
import { defineStore } from "pinia";

type ToastMessage = {
  title: string;
  message: string;
  id: string;
};

export const useToastStore = defineStore("toast", () => {
  const messages = ref<ToastMessage[]>([]);
  const displayTime = ref(3_000);
  const maxMessages = ref(3);

  function triggerNewToast(newToast: Omit<ToastMessage, "id">) {
    const newMessage = { ...newToast, id: crypto.randomUUID() };

    if (messages.value.length >= maxMessages.value) {
      messages.value.shift();
    }

    messages.value.push(newMessage);

    useTimeoutFn(
      () => {
        messages.value.shift();
      },
      displayTime,
      {
        immediate: true,
      }
    );
  }

  return {
    messages,
    displayTime,
    triggerNewToast,
  };
});
