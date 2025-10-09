<script setup lang="ts">
import { useDesignerStore } from "~/stores/designerStore";
import { useMetaStore } from "~/stores/metaStore";
import { usePersonalDataStore } from "~/stores/personalDataStore";

const metaStore = useMetaStore();
metaStore.setMeta({
  title: "Checkout",
  description: "Checkout Page",
});

const router = useRouter();
const designerStore = useDesignerStore();
const personalDataStore = usePersonalDataStore();

if (!designerStore.selectedColor || !designerStore.selectedMotive) {
  router.replace("/");
}
</script>

<template>
  <form
    v-if="designerStore.selectedColor && designerStore.selectedMotive"
    class="flex flex-col p-8"
  >
    <div class="flex flex-col md:grid grid-cols-3 gap-8">
      <div class="flex flex-col gap-2">
        <ShirtPreview />
        <div class="mx-auto flex flex-col">
          <span>Shirt: {{ designerStore.selectedColor.name }}</span>
          <span>Motive: {{ designerStore.selectedMotive.name }}</span>
        </div>
      </div>
      <Card class="flex flex-col gap-6">
        <h2 class="text-2xl font-light tracking-widest">Order Data</h2>
        <ul class="font-medium text-xl flex flex-col gap-2">
          <li class="flex justify-between">
            <span>Shirt:</span>
            <span> {{ designerStore.selectedColor.price.toFixed(2) }}$ </span>
          </li>
          <li class="flex justify-between">
            <span>Motive:</span>
            <span> {{ designerStore.selectedMotive.price.toFixed(2) }}$ </span>
          </li>
        </ul>

        <div class="mt-auto flex flex-col gap-2">
          <hr />
          <div class="flex justify-between font-medium text-xl">
            <span>Total:</span>
            <span>
              {{
                (
                  designerStore.selectedColor.price +
                  designerStore.selectedMotive.price
                ).toFixed(2)
              }}$</span
            >
          </div>
        </div>
      </Card>
      <Card class="flex flex-col gap-6">
        <h2 class="text-2xl font-light tracking-widest">Personal Data</h2>
        <div class="flex flex-col gap-4">
          <FormField
            v-for="field in personalDataStore.fields"
            :key="field.name"
            :field="field"
            :store="personalDataStore"
          />
        </div>
      </Card>
    </div>
    <div class="flex mt-8 justify-end">
      <Button
        type="submit"
        @click.prevent="async () => await personalDataStore.submitOrder()"
      >
        Buy
      </Button>
    </div>
  </form>
  <div v-else>Redirecting to designer...</div>
</template>
