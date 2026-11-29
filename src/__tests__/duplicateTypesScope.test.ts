import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdtemp, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { analyzeProject } from "../analyzeProject";
import { mergeConfig, type IUnusedConfig } from "../config";
import { createDuplicateTypeScope } from "../createDuplicateTypeScope";
import { loadConfigSync } from "../loadConfig";

let projectDir: string;
let configPath: string;

beforeEach(async () => {
  projectDir = await realpath(await mkdtemp(path.join(tmpdir(), "ts-unused-duplicate-scope-")));
  configPath = path.join(projectDir, "tsconfig.json");
  await Bun.write(configPath, JSON.stringify({ compilerOptions: { strict: true }, include: ["packages/**/*.ts"] }));
  await Bun.write(path.join(projectDir, "packages/a/package.json"), JSON.stringify({ name: "a" }));
  await Bun.write(path.join(projectDir, "packages/b/package.json"), JSON.stringify({ name: "b" }));
  await Bun.write(
    path.join(projectDir, "packages/a/one.ts"),
    "type APoint = { x: number; y: number }; type ASize = { x: number; y: number };",
  );
  await Bun.write(path.join(projectDir, "packages/b/two.ts"), "type BPoint = { x: number; y: number };");
});

afterEach(async () => {
  await rm(projectDir, { recursive: true, force: true });
});

async function writeRootPackage(manifest: object): Promise<void> {
  await Bun.write(path.join(projectDir, "package.json"), JSON.stringify({ name: "root", private: true, ...manifest }));
}

async function duplicates(config: IUnusedConfig = {}, target?: string): Promise<string[][]> {
  const results = await analyzeProject(configPath, undefined, target, {
    config: { analyzeExports: false, analyzeProperties: false, analyzeNeverReturnedTypes: false, ...config },
  });
  return (results.duplicateTypes ?? []).map((item) => [
    item.filePath,
    item.typeName,
    item.duplicateOf.filePath,
    item.duplicateOf.typeName,
  ]);
}

const samePackage = ["packages/a/one.ts", "ASize", "packages/a/one.ts", "APoint"];
const crossPackage = ["packages/b/two.ts", "BPoint", "packages/a/one.ts", "APoint"];

describe("duplicate type scope", () => {
  test("compares only within each package at a workspace root by default", async () => {
    await writeRootPackage({ workspaces: ["packages/*"] });

    expect(await duplicates()).toEqual([samePackage]);
    expect(await duplicates({ duplicateTypesScope: "package" })).toEqual([samePackage]);
  });

  test("compares across packages under the project scope", async () => {
    await writeRootPackage({ workspaces: ["packages/*"] });

    expect(await duplicates({ duplicateTypesScope: "project" })).toEqual([samePackage, crossPackage]);
  });

  test("compares the whole project by default when the root is not a workspace", async () => {
    await writeRootPackage({});
    expect(await duplicates()).toEqual([samePackage, crossPackage]);

    await rm(path.join(projectDir, "package.json"));
    expect(await duplicates()).toEqual([samePackage, crossPackage]);
    expect(await duplicates({ duplicateTypesScope: "package" })).toEqual([samePackage]);
  });

  test("recognizes object workspaces and pnpm workspaces as workspace roots", async () => {
    await writeRootPackage({ workspaces: { packages: ["packages/*"] } });
    expect(await duplicates()).toEqual([samePackage]);

    await writeRootPackage({ workspaces: { nohoist: ["**"] } });
    expect(await duplicates()).toEqual([samePackage, crossPackage]);

    await rm(path.join(projectDir, "package.json"));
    await Bun.write(path.join(projectDir, "pnpm-workspace.yaml"), "packages:\n  - packages/*\n");
    expect(await duplicates()).toEqual([samePackage]);
  });

  test("compares a targeted file only within its package", async () => {
    await writeRootPackage({ workspaces: ["packages/*"] });
    const target = path.join(projectDir, "packages/b/two.ts");

    expect(await duplicates({}, target)).toEqual([]);
    expect(await duplicates({ duplicateTypesScope: "project" }, target)).toEqual([crossPackage]);
  });

  test("reports an unreadable root package.json", async () => {
    await Bun.write(path.join(projectDir, "package.json"), "{ not json");

    await expect(duplicates()).rejects.toThrow(`Cannot read workspaces from ${path.join(projectDir, "package.json")}`);
  });

  test("rejects an unknown scope", async () => {
    await Bun.write(path.join(projectDir, "unused.config.ts"), 'export default { duplicateTypesScope: "app" };');

    expect(() => loadConfigSync(projectDir)).toThrow(
      "Invalid duplicateTypesScope: app. Expected auto, package, project.",
    );
    expect(mergeConfig({}).duplicateTypesScope).toBe("auto");
  });

  test("puts files outside every package into one shared scope", () => {
    const scopeOf = createDuplicateTypeScope(projectDir, "package");

    expect(scopeOf(path.join(projectDir, "packages/a/deep/file.ts"))).toBe(path.join(projectDir, "packages/a"));
    expect(scopeOf("/ts-unused-missing/one.ts")).toBe("");
    expect(scopeOf("/ts-unused-missing/two.ts")).toBe("");
  });
});
