<script setup lang="ts">
import { useMetaStore } from "~/stores/metaStore";
import { useToastStore } from "~/stores/toastStore";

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
    <LargeText as="h2"> This is a Demo Page </LargeText>
    <Button @click="$router.back()">Back</Button>
  </div>
</template>
