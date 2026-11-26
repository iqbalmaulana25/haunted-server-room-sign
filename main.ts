// Funniest Sign on a Haunted Server Room Door
// Writes one haunted server room door sign to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Do not knock. The ghost in rack 4 filed a ticket in 1998. It is still open. Enter at your own ping.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
