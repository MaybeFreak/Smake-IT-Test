<script setup lang="ts">
type HeadingLevels = "1" | "2" | "3" | "4" | "5" | "6";

defineProps<{
  as: "span" | "p" | `h${HeadingLevels}`;
}>();
</script>

<template>
  <component
    :is="as"
    class="text-center text-stone-500 font-medium text-4xl tracking-widest"
  >
    <slot />
  </component>
</template>
