<script setup lang="ts">
import { ButtonProps } from "~/types";

const props = defineProps<ButtonProps>();

const style =
  "bg-primary inline-block px-14 py-3 text-white rounded-lg hover:bg-primary/75 active:brightness-95 transition-colors";
</script>
<template>
  <div>
    <button v-if="props.onClick" @click="props.onClick" :class="style">
      <slot />
    </button>
    <NuxtLink v-else-if="props.to" :to="props.to" :class="style">
      <slot />
    </NuxtLink>
  </div>
</template>
