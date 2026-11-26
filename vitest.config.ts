import { defineConfig } from "vitest/config";

// Separate from vite.config.ts: the Cloudflare plugin rejects vitest's environment.
export default defineConfig({
    resolve: { tsconfigPaths: true },
});
