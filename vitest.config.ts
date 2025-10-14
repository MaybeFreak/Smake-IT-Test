import path from "path";
import { defineConfig } from "vitest/config";
import {
  defineVitestConfig,
  defineVitestProject,
} from "@nuxt/test-utils/config";

export default defineConfig({
  test: {
    projects: [
      await defineVitestProject({
        test: {
          name: "unit",
          include: ["test/{e2e,unit}/*.{test,spec}.ts"],
          environment: "node",
        },
      }),
      await defineVitestProject({
        test: {
          name: "nuxt",
          include: ["test/nuxt/*.{test,spec}.ts"],
          environment: "nuxt",
        },
      }),
    ],
  },
});
