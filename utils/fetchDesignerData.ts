import {
  ColorsGetResponse,
  colorsGetSchema,
  MotivesGetResponse,
  motivesGetSchema,
} from "~/schemas/apiSchemas";
import { useDesignerStore } from "~/stores/designerStore";

async function fetchColors() {
  const designerStore = useDesignerStore();
  const { data, error } = await useFetchWithValidation<ColorsGetResponse>(
    "/api/colors",
    colorsGetSchema
  );
  if (data) {
    designerStore.setColors(data);
    designerStore.setSelectedColor(data[0]);
  } else {
    console.error(error.value);
  }
}

async function fetchMotives() {
  const designerStore = useDesignerStore();
  const { data, error } = await useFetchWithValidation<MotivesGetResponse>(
    "/api/motives",
    motivesGetSchema
  );

  if (data) {
    designerStore.setMotives(data);
    designerStore.setSelectedMotive(data[0]);
  } else {
    console.error(error.value);
  }
}

export default {
  fetchColors,
  fetchMotives,
};
