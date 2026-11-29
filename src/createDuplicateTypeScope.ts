import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { DUPLICATE_TYPES_SCOPE } from "./constants.js";
import type { DuplicateTypesScope } from "./types.js";

/** Maps a source file to the comparison scope its type declarations belong to. */
export type DuplicateTypeScopeFn = (fileName: string) => string;

function isWorkspaceRoot(rootDir: string): boolean {
  if (existsSync(path.join(rootDir, "pnpm-workspace.yaml"))) return true;
  const packageJsonPath = path.join(rootDir, "package.json");
  if (!existsSync(packageJsonPath)) return false;
  let manifest: unknown;
  try {
    manifest = JSON.parse(readFileSync(packageJsonPath, "utf8"));
  } catch (error) {
    throw new Error(`Cannot read workspaces from ${packageJsonPath}: ${String(error)}`, { cause: error });
  }
  if (manifest === null || typeof manifest !== "object" || !("workspaces" in manifest)) return false;
  const { workspaces } = manifest;
  if (Array.isArray(workspaces)) return true;
  return workspaces !== null && typeof workspaces === "object" && "packages" in workspaces;
}

/**
 * Creates the scope function for duplicate-type analysis. Under the package scope each file belongs to the package
 * of its nearest directory containing a package.json; files outside any package share one scope. Under the project
 * scope every file shares one scope.
 */
export function createDuplicateTypeScope(rootDir: string, scope: DuplicateTypesScope): DuplicateTypeScopeFn {
  const byPackage =
    scope === DUPLICATE_TYPES_SCOPE.PACKAGE || (scope === DUPLICATE_TYPES_SCOPE.AUTO && isWorkspaceRoot(rootDir));
  if (!byPackage) return () => "";
  const packageDirs = new Map<string, string>();
  const packageDirOf = (dir: string): string => {
    const cached = packageDirs.get(dir);
    if (cached !== undefined) return cached;
    const parent = path.dirname(dir);
    const packageDir = existsSync(path.join(dir, "package.json")) ? dir : parent === dir ? "" : packageDirOf(parent);
    packageDirs.set(dir, packageDir);
    return packageDir;
  };
  return (fileName) => packageDirOf(path.dirname(fileName));
}
