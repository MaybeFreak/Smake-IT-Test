<script setup lang="ts">
import { useMetaStore } from "~/stores/metaStore";

const metaStore = useMetaStore();
metaStore.setMeta({
  title: "Design your Shirt",
  description: "Shirt Designer Page",
});
</script>

<template>
  <Designer />
</template>
