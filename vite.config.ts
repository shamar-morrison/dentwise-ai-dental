import { defineConfig, type Plugin } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";

/**
 * @clerk/nextjs's ESM build calls `require("server-only")` inside auth() and
 * currentUser(). Next.js's bundler rewrites it; in a Worker `require` is not
 * defined, so those calls throw. `server-only` is only a build-time marker with
 * no runtime behavior, so dropping the call is safe.
 */
function clerkServerOnlyRequire(): Plugin {
  return {
    name: "clerk-server-only-require",
    enforce: "pre",
    transform: {
      filter: { id: /@clerk[\\/]nextjs[\\/]dist[\\/]esm[\\/]/, code: 'require("server-only")' },
      handler(code) {
        return { code: code.replaceAll('require("server-only");', ";"), map: null };
      },
    },
  };
}

export default defineConfig({
  plugins: [
    clerkServerOnlyRequire(),
    vinext(),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
