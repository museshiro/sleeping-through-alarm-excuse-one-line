// One line: the funniest excuse for sleeping through your alarm.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I heard the 6:30 alarm, but dream-me turned it off, said 'we're up,' and I went back to sleep to let him handle the morning.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  try {
    writeFileSync("entry.txt", line + "\n", "utf8");
  } catch {
    // Nothing else to do; the line is also printed below.
  }
}

console.log(line);
