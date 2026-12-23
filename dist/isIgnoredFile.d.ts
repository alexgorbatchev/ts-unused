/**
 * Whether a file matches `ignoreFilePatterns`. Patterns match the path relative to the tsconfig directory, so they
 * never match the directories that contain the project.
 */
export declare function isIgnoredFile(filePath: string, tsConfigDir: string, ignoreFilePatterns: string[]): boolean;
