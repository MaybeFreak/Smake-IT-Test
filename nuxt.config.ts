// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@pinia/nuxt", "@nuxtjs/tailwindcss", "@nuxt/test-utils/module"],
  devtools: { enabled: true },
  typescript: {
    tsConfig: {
      exclude: ["node_modules", "dist"],
    },
  },
});
