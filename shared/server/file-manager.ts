import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

export function getContentPath(...pathSegments: string[]) {
  return path.join(process.cwd(), "content", ...pathSegments);
}

export function readContent(...pathSegments: string[]) {
  return readFileSync(getContentPath(...pathSegments), "utf8");
}
