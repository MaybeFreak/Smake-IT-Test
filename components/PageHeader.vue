<script setup lang="ts">
import { useDesignerStore } from "~/stores/designerStore";
import { useMetaStore } from "~/stores/metaStore";
const metaStore = useMetaStore();
const route = useRoute();
const router = useRouter();

const designerStore = useDesignerStore();

const total = computed(() => {
  let sum = 0;
  if (designerStore.selectedColor) {
    sum += designerStore.selectedColor.price;
  }
  if (designerStore.selectedMotive) {
    sum += designerStore.selectedMotive.price;
  }

  if (sum <= 0) {
    return false;
  }
  return sum.toFixed(2);
});
</script>

<template>
  <header
    class="flex bg-slate-200 px-8 py-4 flex-row items-center justify-between"
  >
    <ClientOnly>
      <h1 class="text-primary text-2xl">{{ metaStore.title }}</h1>
      <div class="hidden md:flex items-center">
        <div v-if="route.path === '/'" class="flex items-center gap-4">
          <span v-if="designerStore.total" class="mr-4 font-medium text-2xl">
            {{ designerStore.total }}€
          </span>
          <Button to="/checkout">Go to Checkout</Button>
        </div>
        <Button v-else @click="() => router.back()"> Back </Button>
      </div>
    </ClientOnly>
  </header>
</template>
