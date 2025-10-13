<script setup lang="ts">
import { useToastStore } from "~/stores/toastStore";

const toastStore = useToastStore();
</script>

<template>
  <TransitionGroup
    class="fixed bottom-4 right-4 flex flex-col gap-2"
    name="list"
    tag="ul"
    enter-from-class="translate-x-[150%] opacity-0"
    leave-to-class="translate-x-[150%] opacity-0"
    enter-active-class="transition duration-300"
    leave-active-class="transition duration-300"
  >
    <li
      v-for="message in toastStore.messages"
      :key="message.id"
      class="flex flex-col pointer-events-none bg-red-500/30 text-red-500 border-red-500/50 border-2 rounded p-2"
    >
      <span>
        {{ message.title }}
      </span>
      <span class="text-sm">
        {{ message.message }}
      </span>
    </li>
  </TransitionGroup>
</template>
