import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { useDesignerStore } from "../../stores/designerStore";

const mockColors = [
  {
    name: "viridis",
    color: "#7b18cb",
    price: 16.84,
  },
  {
    name: "alioqui",
    color: "#fdc76c",
    price: 15.24,
  },
  {
    name: "amaritudo",
    color: "#e82b85",
    price: 30.49,
  },
];

const mockMotives = [
  {
    name: "theca",
    img: "https://picsum.photos/seed/5iTlnbbh/100/100",
    price: 18.96,
  },
  {
    name: "tabesco",
    img: "https://picsum.photos/seed/iW40fBCZ/100/100",
    price: 34.98,
  },
  {
    name: "defungo",
    img: "https://loremflickr.com/100/100?lock=1235088360603648",
    price: 47.12,
  },
];

vi.mock("~/utils/useFetchWithValidation", () => ({
  default: vi.fn().mockImplementation(async (url: string, schema: any) => {
    switch (url) {
      case "/api/colors":
        return {
          data: mockColors,
          error: null,
        };
      case "/api/motives":
        return {
          data: mockMotives,
          error: null,
        };
      default:
        return;
    }
  }),
}));

beforeEach(() => {
  // creates a fresh pinia and makes it active
  // so it's automatically picked up by any useStore() call
  // without having to pass it to it: `useStore(pinia)`
  setActivePinia(createPinia());
});

describe("fetchDesignerData", () => {
  describe("fetchColors", () => {
    test("sets fetched colors in designerStore and selects the first color", async () => {
      const designerStore = useDesignerStore();
      await fetchDesignerData.fetchColors();
      expect(designerStore.colors).toStrictEqual(mockColors);
      expect(designerStore.selectedColor).toStrictEqual(mockColors[0]);
    });
  });

  describe("fetchMotives", () => {
    test("sets fetched Motives in the designerStore and selects the first motive", async () => {
      const designerStore = useDesignerStore();
      await fetchDesignerData.fetchMotives();

      expect(designerStore.motives).toStrictEqual(mockMotives);
      expect(designerStore.selectedMotive).toStrictEqual(mockMotives[0]);
    });
  });
});
