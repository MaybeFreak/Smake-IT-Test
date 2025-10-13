<script setup lang="ts">
import { FormField } from "~/types/utils/useFormFunctionality";

defineProps<{
  name: string;
  field: FormField;
  store: {
    setFieldValue: Function;
    setFieldTouched: Function;
  };
}>();
</script>

<template>
  <div class="flex flex-col gap-2">
    <label :for="name" class="font-thin">{{ field.label }}</label>
    <input
      :id="name"
      :name="name"
      class="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary"
      :class="{
        'border-red-500 focus:border-gray-300': field.error && field.touched,
      }"
      :type="field.type ?? 'text'"
      :value="field.value"
      :placeholder="field.placeholder"
      @input="(e) => store.setFieldValue(name, (e.target as HTMLInputElement).value)"
      @blur="() => store.setFieldTouched(name, true)"
    />
    <span
      v-if="field.error && field.touched"
      class="text-red-500/75 text-sm -mt-2"
      >{{ field.error }}</span
    >
  </div>
</template>
