<script setup lang="ts">
import { useDesignerStore } from "~/stores/designerStore";

const designerStore = useDesignerStore();

if (!designerStore.colors) {
  fetchDesignerData.fetchColors();
}
if (!designerStore.motives) {
  fetchDesignerData.fetchMotives();
}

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
  <ClientOnly>
    <div class="flex flex-col gap-4 md:grid md:grid-cols-[60%,auto] p-8">
      <div class="max-h-[80vh] flex items-center justify-center">
        <ShirtPreview />
      </div>
      <Card
        v-if="designerStore.colors || designerStore.motives"
        class="flex flex-col gap-6 h-fit"
      >
        <div class="flex flex-col gap-2">
          <h2 class="text-xl font-medium">Select a color:</h2>
          <ul class="flex flex-wrap gap-2">
            <li v-for="color in designerStore.colors" :key="color.name">
              <span
                :style="{ backgroundColor: color.color }"
                :class="[
                  'w-6 h-6 inline-block rounded-lg hover:ring-primary/50 ring-2 transition-all cursor-pointer ring-primary ring-offset-2',
                  designerStore.selectedColor?.name === color.name
                    ? 'ring-primary pointer-events-none'
                    : 'ring-transparent',
                ]"
                @click="() => designerStore.setSelectedColor(color)"
              />
            </li>
          </ul>
          <span class="flex gap-2">
            <span class="italic">
              {{ designerStore.selectedColor?.name || "No color selected" }}
            </span>
            <span
              v-if="designerStore.showPriceOf('color')"
              class="text-stone-400"
            >
              +{{ designerStore.selectedColor?.price || "N/A" }}$
            </span>
          </span>
        </div>
        <div class="flex flex-col gap-2">
          <h2 class="text-xl font-medium">Select a Motive:</h2>
          <ul class="flex flex-wrap gap-2">
            <li v-for="motive in designerStore.motives" :key="motive.name">
              <Image
                :image="motive.img"
                :size="[100, 100]"
                @click="() => designerStore.setSelectedMotive(motive)"
                :class="[
                  'rounded-lg hover:ring-primary/50 ring-2 transition-all cursor-pointer ring-primary ring-offset-2 overflow-hidden',
                  designerStore.selectedMotive?.name === motive.name
                    ? 'ring-primary pointer-events-none'
                    : 'ring-transparent',
                ]"
              />
            </li>
          </ul>
          <span class="flex gap-2">
            <span class="italic">
              {{ designerStore.selectedMotive?.name || "No Motive selected" }}
            </span>
            <span
              v-if="designerStore.showPriceOf('motive')"
              class="text-stone-400"
            >
              +{{ designerStore.selectedMotive?.price || "N/A" }}$
            </span>
          </span>
        </div>
      </Card>
      <div class="md:hidden flex flex-col gap-4">
        <span v-if="total" class="mr-4 font-medium text-2xl">
          Total: {{ total }}€
        </span>
        <Button to="/checkout">Go to Checkout</Button>
      </div>
    </div>
  </ClientOnly>
</template>
