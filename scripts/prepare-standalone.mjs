// `output: "standalone"` leaves public/ and .next/static/ out of the bundle.
// pnpm 11 doesn't run post-build hooks, so this is chained into `build`.
import { cpSync, existsSync } from "node:fs";

const dest = ".next/standalone";
if (!existsSync(`${dest}/server.js`)) {
  console.error("prepare-standalone: .next/standalone/server.js missing; did `next build` run?");
  process.exit(1);
}
cpSync("public", `${dest}/public`, { recursive: true });
cpSync(".next/static", `${dest}/.next/static`, { recursive: true });
console.log("prepare-standalone: copied public/ and .next/static/");
