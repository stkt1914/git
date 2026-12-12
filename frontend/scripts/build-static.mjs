import { access, rename, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const frontendDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const routeDir = path.join(frontendDir, "src", "app", "api", "backend");
const routeBackupDir = path.join(frontendDir, ".next-static-api-backup");
const outputDir = path.join(frontendDir, ".next-static");
const nextDir = path.join(frontendDir, ".next");

async function exists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

async function restoreRoute() {
  if ((await exists(routeBackupDir)) && !(await exists(routeDir))) {
    await rename(routeBackupDir, routeDir);
  }
}

async function run() {
  await restoreRoute();

  if (!(await exists(routeDir))) {
    throw new Error(`API route directory not found: ${routeDir}`);
  }

  await rm(outputDir, { recursive: true, force: true });
  await rm(nextDir, { recursive: true, force: true });
  await rm(routeBackupDir, { recursive: true, force: true });
  await rename(routeDir, routeBackupDir);

  try {
    await new Promise((resolve, reject) => {
      const command = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
      const child = spawn(command, ["exec", "next", "build"], {
        cwd: frontendDir,
        env: {
          ...process.env,
          NEXT_OUTPUT: "export",
          NEXT_DIST_DIR: ".next-static",
          NEXT_PUBLIC_STATIC_PREVIEW: "true",
        },
        shell: process.platform === "win32",
        stdio: "inherit",
      });

      child.on("error", reject);
      child.on("exit", (code) => {
        if (code === 0) {
          resolve();
          return;
        }

        reject(new Error(`Static build exited with code ${code ?? "unknown"}`));
      });
    });
  } finally {
    await restoreRoute();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
