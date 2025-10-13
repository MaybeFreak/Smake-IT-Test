import { defineStore } from "pinia";
import {
  Color,
  ColorsGetResponse,
  Motive,
  MotivesGetResponse,
} from "~/schemas/apiSchemas";

export const useDesignerStore = defineStore("designer", () => {
  const colors = ref<ColorsGetResponse | null>(null);
  const motives = ref<MotivesGetResponse | null>(null);
  const selectedColor = ref<Color | null>(null);
  const selectedMotive = ref<Motive | null>(null);

  function setColors(newColors: ColorsGetResponse) {
    colors.value = newColors;
  }

  function setMotives(newMotives: MotivesGetResponse) {
    motives.value = newMotives;
  }

  function setSelectedColor(color: Color) {
    selectedColor.value = color;
  }

  function setSelectedMotive(motive: Motive) {
    selectedMotive.value = motive;
  }

  function showPriceOf(of: "color" | "motive") {
    switch (of) {
      case "color":
        return selectedColor.value?.price && selectedColor.value?.price > 0;
      case "motive":
        return selectedMotive.value?.price && selectedMotive.value?.price > 0;
      default:
        return false;
    }
  }

  function reset() {
    colors.value = null;
    motives.value = null;
    selectedColor.value = null;
    selectedMotive.value = null;
  }

  const total = computed(() => {
    return (
      (selectedColor.value?.price || 0) +
      (selectedMotive.value?.price || 0).toFixed(2)
    );
  });

  return {
    colors,
    motives,
    setColors,
    setMotives,
    selectedColor,
    setSelectedColor,
    selectedMotive,
    setSelectedMotive,
    showPriceOf,
    reset,
    total,
  };
});
