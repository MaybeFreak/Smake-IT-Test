<script setup lang="ts">
import { usePersonalDataStore } from "~/stores/personalDataStore";

const personalDataStore = usePersonalDataStore();
</script>

<template>
  <Card class="flex flex-col gap-6">
    <h2 class="text-2xl font-light tracking-widest">Personal Data</h2>
    <div class="flex flex-col gap-4">
      <FormField
        v-for="[name, field] in Object.entries(personalDataStore.fields)"
        :key="name"
        :name="name"
        :field="field"
        :store="personalDataStore"
      />
    </div>
  </Card>
</template>
