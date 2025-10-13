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
      <OrderData />
      <PersonalData />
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
