import type { SourceFile } from "ts-morph";
import type { IsTestFileFn } from "./types.js";
/**
 * Default test file detection using built-in patterns.
 * Checks for test file extensions and __tests__ directory.
 */
export declare function isTestFile(sourceFile: SourceFile): boolean;
/**
 * Creates a test file detection function based on custom patterns.
 *
 * @param patterns - Array of glob patterns to identify test files
 * @returns A function that checks if a source file is a test file
 */
export declare function createIsTestFile(patterns?: string[]): IsTestFileFn;
