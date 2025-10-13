<script setup lang="ts">
import { useDesignerStore } from "~/stores/designerStore";

const designerStore = useDesignerStore();
</script>

<template>
  <Card class="flex flex-col gap-6">
    <h2 class="text-2xl font-light tracking-widest">Order Data</h2>
    <ul class="font-medium text-xl flex flex-col gap-2">
      <li v-if="designerStore.selectedColor" class="flex justify-between">
        <span>Shirt:</span>
        <span> {{ designerStore.selectedColor.price.toFixed(2) }}$ </span>
      </li>
      <li v-if="designerStore.selectedMotive" class="flex justify-between">
        <span>Motive:</span>
        <span> {{ designerStore.selectedMotive.price.toFixed(2) }}$ </span>
      </li>
    </ul>

    <div class="mt-auto flex flex-col gap-2">
      <hr />
      <div class="flex justify-between font-medium text-xl">
        <span>Total:</span>
        <span>
          {{ designerStore.total }}
        </span>
      </div>
    </div>
  </Card>
</template>
