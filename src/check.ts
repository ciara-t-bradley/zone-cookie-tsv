import { readFileSync } from "node:fs";
const path = process.argv[2];
if (!path) process.exit(0);
const raw = readFileSync(path, "utf8").trim();
if (!raw) process.exit(0);
const now = Math.floor(Date.now() / 1000);
for (const line of raw.split(/\r?\n/)) {
  const m = line.match(/^(\S+)\s*=\s*(\d+)$/);
  if (m && Number(m[2]) < now) process.stdout.write(`${m[1]}\t${m[2]}\texpired\n`);
}