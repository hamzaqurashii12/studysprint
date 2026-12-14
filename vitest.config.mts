import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = fileURLToPath(new URL("./", import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      // Same "@/..." imports as the app (see tsconfig.json "paths").
      { find: /^@\//, replacement: root },
      // Next.js handles `import "server-only"` itself. Tests run in plain Node,
      // so point it at Next's bundled no-op copy instead of a separate package.
      {
        find: /^server-only$/,
        replacement: root + "node_modules/next/dist/compiled/server-only/empty.js",
      },
    ],
  },
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    exclude: ["node_modules/**", ".next/**"],
  },
});
