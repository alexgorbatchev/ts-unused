import { type Project, type SourceFile } from "ts-morph";
/**
 * Normalizes a path for map lookups: absolute, forward slashes, and lowercase on case-insensitive file systems.
 */
export declare function toComparablePath(filePath: string): string;
/**
 * Maps every JavaScript and declaration file the tsconfig would emit back to the source file that emits it,
 * using the same TypeScript API tsc uses to name emitted files. Keys are comparable paths.
 * Returns an empty map for outFile builds, which bundle all sources into one output.
 */
export declare function mapBuildOutputsToSources(project: Project, projectFiles: SourceFile[]): Map<string, SourceFile>;
