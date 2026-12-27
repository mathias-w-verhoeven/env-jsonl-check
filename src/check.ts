import { readFileSync } from "node:fs";
const raw = readFileSync(0, "utf8").trim().split("\n");
const out: string[] = [];
let prev = "";
for (const line of raw) {
  if (!line) continue;
  const key = JSON.parse(line).key as string;
  if (key && key !== prev) { out.push(key); prev = key; }
}
process.stdout.write(JSON.stringify({ keys: out }) + "\n");