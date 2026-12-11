
import { spawnSync } from "child_process";
import { existsSync } from "fs";

const [day, part] = process.argv.slice(2);

if (!day) {
    console.log("Usage: npm run solve -- <day> [part]");
    process.exit(1);
}

const dayFolder = `day-${day.padStart(2, "0")}`;

const fileName = part
    ? `part-${part.padStart(2, "0")}.ts`
    : "solution.ts";

const filePath = `years/2026/${dayFolder}/${fileName}`;

if (!existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
}

const result = spawnSync("npx", ["tsx", filePath], {
    stdio: "inherit",
    shell: true
});

process.exit(result.status ?? 1);