/**
 * Converts a glob-like pattern to a RegExp.
 * Supports:
 * - `*` matches any characters except `/`
 * - `**` matches any characters including `/`; `**\/` also matches no directory at all
 * - `?` matches any single character
 */
export declare function patternToRegex(pattern: string): RegExp;
/**
 * Checks if a string matches any of the given patterns.
 * Patterns can be exact strings or glob-like patterns.
 *
 * @param value - The string to test
 * @param patterns - Array of patterns to match against
 * @returns true if the value matches any pattern
 */
export declare function matchesPattern(value: string, patterns: string[]): boolean;
/**
 * Checks if a file path matches any of the given patterns.
 * Normalizes the path before matching.
 *
 * @param filePath - The file path to test (can be absolute or relative)
 * @param patterns - Array of glob patterns to match against
 * @returns true if the file matches any pattern
 */
export declare function matchesFilePattern(filePath: string, patterns: string[]): boolean;
