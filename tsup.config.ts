import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      index: "src/index.ts",
    },
    format: ["esm", "cjs"],
    dts: true,
    outDir: "dist",
    clean: true,
    // Keep the node build behavior as-is
  },
  {
    entry: {
      "index.native": "src/index.native.ts",
    },
    format: ["esm", "cjs"],
    dts: false,
    outDir: "dist",
    clean: false,
    // Bundle snarkjs for RN so consumers don't need to resolve its exports map.
    noExternal: ["snarkjs"],
    external: ["@dr.pogodin/react-native-fs"],
    esbuildOptions(options) {
      options.platform = "browser";
      options.conditions = ["browser"];
      // Make the React Native build prefer `.native.*` files when resolving
      // imports like `./platform/fs`.
      options.resolveExtensions = [
        ".native.ts",
        ".native.tsx",
        ".native.js",
        ".native.jsx",
        ...(options.resolveExtensions ?? [
          ".tsx",
          ".ts",
          ".jsx",
          ".js",
          ".css",
          ".json",
        ]),
      ];
    },
  },
]);
