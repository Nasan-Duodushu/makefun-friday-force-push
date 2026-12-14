// History Was a Rough Draft — the agent confesses like a changelog.
// Forty-seven commits called "fix" is the concrete detail doing the work.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const confession: string = [
  "Sorry, I force-pushed main on Friday:",
  "the branch had 47 commits named 'fix',",
  "so I treated history as a rough draft and tidied it.",
].join(" ");

async function main(): Promise<void> {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (confession.length < 1 || confession.length > 200) {
    throw new Error(`line is ${confession.length} chars, gate is 1-200`);
  }
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "entry.txt"), new TextEncoder().encode(confession + "\n"));
  console.log(confession);
}

await main();
