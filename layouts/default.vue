<script setup lang="ts">
import PageHeader from "../components/PageHeader.vue";
</script>

<template>
  <div class="h-screen grid grid-rows-[auto,1fr,auto]">
    <Toast />
    <PageHeader />
    <NuxtPage />
    <PageFooter />
  </div>
</template>
