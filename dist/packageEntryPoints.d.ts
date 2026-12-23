import type { Project, SourceFile } from "ts-morph";
export interface IPackageEntryPoints {
    /** Every entry target listed in package.json (e.g., "./dist/index.js", "./dist/index.d.ts") */
    targets: string[];
    /** The project source files the entry targets resolve to */
    sourceFiles: SourceFile[];
}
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
 * Parses package.json and resolves its entry targets to the project source files they are built from.
 * Targets that resolve to no project source file (e.g. stylesheets) are left out of `sourceFiles`.
 */
export declare function resolvePackageEntryPoints(packageJsonPath: string, project: Project, projectFiles: SourceFile[], packageEntryPointSources?: Record<string, string>): IPackageEntryPoints;
