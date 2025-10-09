<script setup lang="ts">
import { useElementSize } from "@vueuse/core";
import { useDesignerStore } from "~/stores/designerStore";

const designerStore = useDesignerStore();
const element = ref();

const { width } = useElementSize(element);
</script>

<template>
  <div
    v-if="designerStore.selectedColor"
    class="relative h-fit w-full"
    :style="{ color: designerStore?.selectedColor?.color }"
  >
    <ShirtSvg class="max-h-[75vh] mx-auto" />
    <Image
      v-if="designerStore.selectedMotive"
      :key="designerStore.selectedMotive.name"
      :image="designerStore.selectedMotive?.img"
      class="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
      image-class="w-1/5 aspect-square"
    />
  </div>
</template>
