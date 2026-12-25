import { SEVERITY } from "../constants";
import { describe, expect, test } from "bun:test";
import assert from "node:assert";
import path from "node:path";
import { analyzeProject } from "../analyzeProject";
import { analyzeFunctionReturnTypes } from "../analyzeFunctionReturnTypes";
import { fixProject } from "../fixProject";
import { isTestFile } from "../isTestFile";
import { commitFixProject, withNativeProject } from "./helpers";

describe("Never-Returned Types Detection", () => {
  const fixturesDir = path.join(process.cwd(), "test-project");
  const tsConfigPath = path.join(fixturesDir, "tsconfig.json");

  test("counts bare returns as undefined only in the function that owns them", async () => {
    const code = `
      function label(found: boolean): string | undefined {
        if (!found) return;
        return "Save";
      }
      async function asyncLabel(found: boolean): Promise<string | void> {
        if (!found) return;
        return "Save";
      }
      function onlyBare(): string | undefined {
        return;
      }
      function outer(): string | number | undefined {
        [1].map(n => { if (n) return; return n; });
        return "Save";
      }
    `;
    await withNativeProject({ "labels.ts": code }, async (project, root) => {
      const source = await project.program.getSourceFile(path.join(root, "labels.ts"));
      assert(source);
      const findings = await analyzeFunctionReturnTypes(project.checker, source, root);
      expect(findings.map((finding) => [finding.functionName, finding.neverReturnedType]).sort()).toEqual([
        ["onlyBare", "string"],
        ["outer", "number"],
        ["outer", "undefined"],
      ]);
    });
  });

  test("fix keeps a bare return's undefined branch while removing an unused branch", async () => {
    const code = `function label(found: boolean): string | number | undefined {
  if (!found) return;
  return "Save";
}
console.log(label(false), label(true));
`;
    await withNativeProject({ "labels.ts": code }, async (_project, root) => {
      commitFixProject(root);
      const result = await fixProject(path.join(root, "tsconfig.json"));
      expect(result.errors).toEqual([]);
      expect(result.fixedNeverReturnedTypes).toBe(1);
      expect(await Bun.file(path.join(root, "labels.ts")).text()).toBe(code.replace(" | number", ""));
    });
  });

  test("keeps implicit undefined only for functions that can fall through", async () => {
    const code = `
      function label(ids: string[], target: string): string | undefined {
        for (const id of ids) {
          if (id === target) return id;
        }
      }
      async function asyncLabel(found: boolean): Promise<string | undefined> {
        if (found) return "Save";
      }
      function requiredLabel(found: boolean): string | undefined {
        if (found) return "Save";
        throw new Error("Missing label");
      }
      function outer(): string | undefined {
        function nested(found: boolean): string | undefined {
          if (found) return "Save";
        }
        return nested(true) ?? "Fallback";
      }
    `;
    await withNativeProject({ "labels.ts": code }, async (project, root) => {
      const source = await project.program.getSourceFile(path.join(root, "labels.ts"));
      assert(source);
      const findings = await analyzeFunctionReturnTypes(project.checker, source, root);
      expect(findings.map((finding) => [finding.functionName, finding.neverReturnedType]).sort()).toEqual([
        ["outer", "undefined"],
        ["requiredLabel", "undefined"],
      ]);
    });
  });

  test("fix preserves implicit undefined when narrowing a lookup result", async () => {
    const code = `function findLabel(ids: string[], target: string): string | number | undefined {
  for (const id of ids) {
    if (id === target) return id;
  }
}
console.log(findLabel([], "x"));
`;
    await withNativeProject({ "labels.ts": code }, async (_project, root) => {
      commitFixProject(root);
      const result = await fixProject(path.join(root, "tsconfig.json"));
      expect(result.errors).toEqual([]);
      expect(result.fixedNeverReturnedTypes).toBe(1);
      expect(await Bun.file(path.join(root, "labels.ts")).text()).toBe(code.replace(" | number", ""));
    });
  });

  test("detects union type branches that are never returned", async () => {
    const results = await analyzeProject(tsConfigPath, undefined, undefined, isTestFile);

    // Should have neverReturnedTypes property
    expect(results.neverReturnedTypes).toBeDefined();
    expect(Array.isArray(results.neverReturnedTypes)).toBe(true);

    assert(results.neverReturnedTypes, "neverReturnedTypes is undefined");

    // Case 1: alwaysSucceeds never returns ErrorResult
    const alwaysSucceeds = results.neverReturnedTypes.find(
      (r) => r.functionName === "alwaysSucceeds" && r.neverReturnedType === "ErrorResult",
    );
    expect(alwaysSucceeds).toBeDefined();
    expect(alwaysSucceeds?.severity).toBe(SEVERITY.ERROR);

    // Case 2: alwaysFails never returns SuccessResult
    const alwaysFails = results.neverReturnedTypes.find(
      (r) => r.functionName === "alwaysFails" && r.neverReturnedType === "SuccessResult",
    );
    expect(alwaysFails).toBeDefined();
    expect(alwaysFails?.severity).toBe(SEVERITY.ERROR);

    // Case 3: sometimesSucceeds returns both types (should NOT be flagged)
    const sometimesSucceeds = results.neverReturnedTypes.filter((r) => r.functionName === "sometimesSucceeds");
    expect(sometimesSucceeds.length).toBe(0);

    // Case 4: asyncAlwaysSucceeds never returns ErrorResult (even with Promise)
    const asyncAlwaysSucceeds = results.neverReturnedTypes.find(
      (r) => r.functionName === "asyncAlwaysSucceeds" && r.neverReturnedType === "ErrorResult",
    );
    expect(asyncAlwaysSucceeds).toBeDefined();

    // Case 5: neverWarns never returns WarningResult
    const neverWarns = results.neverReturnedTypes.find(
      (r) => r.functionName === "neverWarns" && r.neverReturnedType === "WarningResult",
    );
    expect(neverWarns).toBeDefined();

    // Case 6: onlyReturnsString never returns number or boolean
    const onlyReturnsStringNumber = results.neverReturnedTypes.find(
      (r) => r.functionName === "onlyReturnsString" && r.neverReturnedType === "number",
    );
    const onlyReturnsStringBoolean = results.neverReturnedTypes.find(
      (r) => r.functionName === "onlyReturnsString" && r.neverReturnedType === "boolean",
    );
    expect(onlyReturnsStringNumber).toBeDefined();
    expect(onlyReturnsStringBoolean).toBeDefined();

    // Case 7: returnsAll returns all types (should NOT be flagged)
    const returnsAll = results.neverReturnedTypes.filter((r) => r.functionName === "returnsAll");
    expect(returnsAll.length).toBe(0);
  });

  test("includes file location information", async () => {
    const results = await analyzeProject(tsConfigPath, undefined, undefined, isTestFile);

    assert(results.neverReturnedTypes, "neverReturnedTypes is undefined");

    const result = results.neverReturnedTypes.find((r) => r.functionName === "alwaysSucceeds");
    expect(result).toBeDefined();
    expect(result?.filePath).toContain("return-types.ts");
    expect(result?.line).toBeGreaterThan(0);
    expect(result?.character).toBeGreaterThan(0);
  });

  test("displays simple type names without import paths", async () => {
    const results = await analyzeProject(tsConfigPath, undefined, undefined, isTestFile);

    assert(results.neverReturnedTypes, "neverReturnedTypes is undefined");

    // Check imported types show simple names, not full import paths
    const importedTypeResult = results.neverReturnedTypes.find((r) => r.functionName === "processWithImportedTypes");
    expect(importedTypeResult).toBeDefined();
    expect(importedTypeResult?.neverReturnedType).toBe("LocalError");
    expect(importedTypeResult?.neverReturnedType).not.toContain("import(");
    expect(importedTypeResult?.neverReturnedType).not.toContain("/");

    // Check async with imported types
    const asyncImportedResult = results.neverReturnedTypes.find(
      (r) => r.functionName === "asyncProcessWithImportedTypes",
    );
    expect(asyncImportedResult).toBeDefined();
    expect(asyncImportedResult?.neverReturnedType).toBe("LocalError");
    expect(asyncImportedResult?.neverReturnedType).not.toContain("import(");

    // Check explicit imported union types
    const explicitResult = results.neverReturnedTypes.find((r) => r.functionName === "explicitImportedType");
    expect(explicitResult).toBeDefined();
    expect(explicitResult?.neverReturnedType).toBe("LocalError");
    expect(explicitResult?.neverReturnedType).not.toContain("import(");

    // Check inline object types with imported types - should not have full import paths
    const inlineResult = results.neverReturnedTypes.find((r) => r.functionName === "inlineObjectReturn");
    expect(inlineResult).toBeDefined();
    // The type should not contain import() paths
    expect(inlineResult?.neverReturnedType).not.toContain("import(");
    expect(inlineResult?.neverReturnedType).not.toMatch(/\/.*\/.*\//); // No file paths with multiple slashes

    // Check very long inline types are truncated to reasonable length
    const longTypeResult = results.neverReturnedTypes.find((r) => r.functionName === "veryLongInlineType");
    expect(longTypeResult).toBeDefined();
    // Type should be truncated to max 100 characters with ellipsis
    expect(longTypeResult?.neverReturnedType.length).toBeLessThanOrEqual(103); // 100 + "..." = 103
    assert(longTypeResult);
    expect(longTypeResult.neverReturnedType.endsWith("...") || longTypeResult.neverReturnedType.length <= 100).toBe(
      true,
    );
  });
});
