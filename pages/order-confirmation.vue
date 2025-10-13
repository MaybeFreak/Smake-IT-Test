<script setup lang="ts">
import { useDesignerStore } from "~/stores/designerStore";
import { useMetaStore } from "~/stores/metaStore";
import { usePersonalDataStore } from "~/stores/personalDataStore";

const metaStore = useMetaStore();
metaStore.setMeta({
  title: "Order Confirmation",
  description: "Order Confirmation Page",
});

const personalDataStore = usePersonalDataStore();
const designerStore = useDesignerStore();
</script>

<template>
  <div
    class="self-center justify-self-center flex flex-col gap-8 items-center p-8"
  >
    <LargeText as="h2" class="text-stone-500 font-medium text-center text-4xl">
      Thank you for your order.
    </LargeText>
    <Button
      label="Back"
      @click="
        () => {
          personalDataStore.resetForm();
          designerStore.selectedColor = designerStore.colors![0];
          designerStore.selectedMotive = designerStore.motives![0];
          $router.push('/');
        }
      "
      >Design another product</Button
    >
  </div>
</template>
