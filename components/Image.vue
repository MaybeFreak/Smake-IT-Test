<script setup lang="ts">
const props = defineProps<{
  image: string;
  size?: [number, number];
  imageClass?: string;
}>();

const isLoaded = ref(false);
const error = ref(false);

const style = computed(() => {
  if (props.size) {
    return {
      width: `${props.size[0]}px`,
      height: `${props.size[1]}px`,
    };
  }
});
</script>

<template>
  <div :style="style" :class="['flex', imageClass]">
    <img
      v-if="!error"
      :src="props.image"
      alt=""
      @load="() => (isLoaded = true)"
      @error="
        () => {
          error = true;
        }
      "
    />
    <div
      v-if="!isLoaded && !error"
      class="grow flex items-center justify-center"
    >
      <span
        class="aspect-square w-8 rounded-full border-2 border-t-primary border-primary/50 animate-spin"
      />
    </div>
    <div
      v-if="error"
      class="grow bg-red-500/20 flex items-center justify-center"
    >
      <span class="text-red-500/75 text-xs text-center"
        >There has been an Error while loading the motive</span
      >
    </div>
  </div>
</template>
