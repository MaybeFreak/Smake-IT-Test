import { defineStore } from "pinia";

export const useMetaStore = defineStore("meta", () => {
  const title = ref("");
  const description = ref("");

  function setTitle(newTitle: string) {
    title.value = newTitle;
    useHead({ title: newTitle });
  }

  function setDescription(newDescription: string) {
    description.value = newDescription;
    useHead({ meta: [{ name: "description", content: newDescription }] });
  }

  function setMeta({
    title,
    description,
  }: {
    title?: string;
    description?: string;
  }) {
    if (title) {
      setTitle(title);
    }

    if (description) {
      setDescription(description);
    }
  }

  return {
    title,
    description,
    setTitle,
    setDescription,
    setMeta,
  };
});
