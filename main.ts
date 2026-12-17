// A quiet shelf holds its shape long after the hammer rests.
// One excuse, no extra packages required to print it.
// The joke is about a cleanup tool that became structural.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I need one more dependency to uninstall the dependencies I installed to uninstall dependencies — it's load-bearing now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
