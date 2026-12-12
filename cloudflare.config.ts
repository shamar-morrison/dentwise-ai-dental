import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "dentwise-ai-dental",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-12",
    // Exposes secrets on process.env, which Clerk, Prisma and Resend read.
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      // Server-only secrets: read from .env locally, uploaded with
      // `npm run deploy:vinext -- --secrets-file .env` when deploying.
      // NEXT_PUBLIC_* values are inlined into the bundle at build time instead.
      DATABASE_URL: bindings.secret(),
      CLERK_SECRET_KEY: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      ADMIN_EMAIL: bindings.secret(),
    },
  }),
});
