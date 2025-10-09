<script setup lang="ts">
import { useMetaStore } from "~/stores/metaStore";

const metaStore = useMetaStore();
metaStore.setMeta({
  title: "About This Project",
  description: "About This Project Page",
});
</script>

<template>
  <div
    class="self-center justify-self-center flex flex-col gap-8 items-center p-8"
  >
    <span class="text-center text-stone-500 font-medium text-4xl">
      This is a Demo Page
    </span>
    <Button label="Back" @click="$router.back()">Back</Button>
  </div>
</template>
