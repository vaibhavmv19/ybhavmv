import path from "node:path";
import { fileURLToPath } from "node:url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  reactStrictMode: true,
  // The repo sits inside a folder that has its own package-lock.json; keep tracing scoped here.
  outputFileTracingRoot: dirname,
};
