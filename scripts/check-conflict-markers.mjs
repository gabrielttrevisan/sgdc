import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const staged = process.argv.includes("--staged");
const listedFiles = spawnSync("git", ["ls-files", "-z"], {
  encoding: "buffer",
  maxBuffer: 64 * 1024 * 1024,
});

if (listedFiles.status !== 0) {
  process.stderr.write(listedFiles.stderr?.toString() || "Não foi possível listar os arquivos Git.\n");
  process.exit(1);
}

const files = listedFiles.stdout
  .toString("utf8")
  .split("\0")
  .filter(Boolean);

const markerPattern = new RegExp(
  `^(?:<{7}|={7}|>{7}|\\|{7})(?: |$)`,
);
const conflicts = [];

for (const file of files) {
  let contents;

  if (staged) {
    const result = spawnSync("git", ["show", `:${file}`], {
      encoding: "buffer",
      maxBuffer: 64 * 1024 * 1024,
    });

    if (result.status !== 0) {
      process.stderr.write(
        result.stderr?.toString() || `Não foi possível verificar ${file} no índice Git.\n`,
      );
      process.exit(1);
    }
    contents = result.stdout;
  } else {
    try {
      contents = readFileSync(file);
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
  }

  if (contents.includes(0)) continue;

  const lines = contents.toString("utf8").split(/\r?\n/);
  lines.forEach((line, index) => {
    if (markerPattern.test(line))
      conflicts.push(`${file}:${index + 1}: ${line}`);
  });
}

if (conflicts.length > 0) {
  process.stderr.write(
    `Foram encontrados marcadores de conflito Git:\n${conflicts.join("\n")}\n`,
  );
  process.exit(1);
}

console.log("Nenhum marcador de conflito Git encontrado.");
