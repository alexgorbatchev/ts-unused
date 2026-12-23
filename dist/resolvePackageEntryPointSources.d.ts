import type { SourceFile } from "typescript/ast";
/** Validates explicit package target mappings without adding files to the analyzed project. */
export declare function resolvePackageEntryPointSources(packageDir: string, targets: string[], projectFiles: SourceFile[], packageEntryPointSources: Record<string, string>): Map<string, SourceFile>;
