<script setup lang="ts">
import { useHeaderStore } from "~/stores/headerStore";

const { headerTitle } = useHeaderStore();
</script>

<template>
  <header class="bg-slate-200 px-8 py-4">
    <h1 class="text-primary text-2xl">
      {{ headerTitle }}
    </h1>
  </header>
</template>
