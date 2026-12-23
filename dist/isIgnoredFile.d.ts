import type { SourceFile } from "ts-morph";
/**
 * Whether a file matches `ignoreFilePatterns`. Patterns match the path relative to the tsconfig directory, so they
 * never match the directories that contain the project.
 */
export declare function isIgnoredFile(sourceFile: SourceFile, tsConfigDir: string, ignoreFilePatterns: string[]): boolean;
