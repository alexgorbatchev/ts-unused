import type { SourceFile } from "typescript/ast";
import type { Project } from "typescript/async";
/**
 * Finds package.json by walking up from the given directory.
 * @param startDir - The directory to start searching from
 * @param maxLevels - Maximum number of parent directories to traverse (default: 0, only same directory)
 */
export declare function findPackageJson(startDir: string, maxLevels?: number): string | null;
/**
 * Resolves a dist path to a source path by naming convention.
 * Converts paths like "./dist/index.js" to "src/index.ts"
 */
export declare function resolveDistToSource(distPath: string, packageDir: string): string | null;
/**
 * Parses package.json and extracts all entry targets from `main`, `module`, `types`, `typings`, and `exports`.
 */
export declare function getPackageEntryTargets(packageJsonPath: string): string[];
/**
 * Resolves package entry targets to the project source files they are built from.
 */
export declare function resolvePackageEntryPoints(packageDir: string, targets: string[], project: Project, configPath: string, projectFiles: SourceFile[], packageEntryPointSources?: Record<string, string>): Promise<SourceFile[]>;
