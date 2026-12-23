import type { DuplicateTypesScope, RuleName, RuleSeverity } from "./types.js";
export type { DuplicateTypesScope, RuleName, RuleSeverity } from "./types.js";
/**
 * Configuration options for ts-unused analysis.
 */
export interface IUnusedConfig {
    /**
     * TODO/ignore findings and story-only usage use their own rules; unused-rule overrides also apply to test-only
     * usages.
     */
    rules?: Partial<Record<RuleName, RuleSeverity>>;
    /**
     * Patterns to identify test files. Supports glob patterns.
     * Files matching these patterns will be treated as test files
     * and their usages won't count as production usage.
     *
     * @default ["**\/*.test.ts", "**\/*.test.tsx", "**\/*.spec.ts", "**\/*.spec.tsx", "**\/__tests__/**"]
     */
    testFilePatterns?: string[];
    /**
     * Patterns to identify Storybook story files (Component Story Format), matched against the path relative to the
     * tsconfig directory. Storybook loads these files by glob and reads their exports, so the default export (the CSF
     * meta) and every story export count as used. Named variable and function exports are stories unless the meta's
     * `includeStories` / `excludeStories` leave them out; when those cannot be read statically, every named variable
     * and function export is treated as a story. Everything else in story files is analyzed normally. Usage from story
     * files counts, but code outside story files that only stories use is reported by the `storyOnlyUsage` rule.
     * A file that also matches `testFilePatterns` is a test file. Use `[]` to turn story handling off.
     *
     * @default ["**\/*.stories.ts", "**\/*.stories.tsx", "**\/*.stories.js", "**\/*.stories.jsx", "**\/*.stories.mjs"]
     */
    storyFilePatterns?: string[];
    /**
     * Patterns for files to completely ignore during analysis.
     * Supports glob patterns, matched against the path relative to the tsconfig directory.
     * Ignored files produce no findings and are never edited by fix; their references still count as usage.
     *
     * @default []
     */
    ignoreFilePatterns?: string[];
    /**
     * Export names to ignore (will not be reported as unused).
     * Supports exact names or glob patterns.
     *
     * @default []
     */
    ignoreExports?: string[];
    /**
     * Property names to ignore (will not be reported as unused).
     * Supports exact names or glob patterns.
     *
     * @default []
     */
    ignoreProperties?: string[];
    /**
     * Type names to ignore in property and duplicate-type analysis.
     * Supports exact names or glob patterns.
     *
     * @default []
     */
    ignoreTypes?: string[];
    /**
     * Whether to ignore module augmentation declarations.
     * Module augmentations (declare module "...") are typically used
     * to extend existing types and don't have direct usages.
     *
     * @default true
     */
    ignoreModuleAugmentations?: boolean;
    /**
     * Whether to analyze properties for unused status.
     *
     * @default true
     */
    analyzeProperties?: boolean;
    /**
     * Whether to analyze exports for unused status.
     *
     * @default true
     */
    analyzeExports?: boolean;
    /**
     * Whether to analyze for never-returned types in function return types.
     *
     * @default true
     */
    analyzeNeverReturnedTypes?: boolean;
    /**
     * Whether to report structurally identical interfaces and type aliases.
     * Includes primitive aliases and unions.
     * @default true
     */
    analyzeDuplicateTypes?: boolean;
    /**
     * Which declarations duplicate-type analysis compares with each other.
     * - `"package"`: only declarations in the same package, the nearest directory with a package.json.
     * - `"project"`: every declaration in the analyzed project.
     * - `"auto"`: `"package"` when the tsconfig directory is a workspace root (its package.json declares
     *   `workspaces`, or it contains pnpm-workspace.yaml), otherwise `"project"`.
     *
     * @default "auto"
     */
    duplicateTypesScope?: DuplicateTypesScope;
    /**
     * Whether to detect completely unused files.
     *
     * @default true
     */
    detectUnusedFiles?: boolean;
    /**
     * Enable package mode to treat exports as "used" if they are re-exported
     * through barrel files up to a package entry point (defined in package.json).
     *
     * When enabled, the analyzer will:
     * 1. Look for package.json in the project directory
     * 2. Parse entry points from `main`, `module`, and `exports` fields
     * 3. Consider any export that is re-exported through the barrel chain
     *    to a package entry point as "used" (part of the public API)
     *
     * This is useful for library authors who want to ensure their public API
     * is properly exposed while still detecting truly unused internal code.
     *
     * @default false
     */
    packageMode?: boolean;
    /**
     * Maps explicit package.json entry targets to their source entry files when a
     * bundler renames outputs. Relative paths resolve from the package directory.
     * Sources must be included by the analyzed tsconfig, not declarations or dependencies.
     * Explicit mappings take precedence over automatic resolution and require packageMode.
     *
     * @default {}
     */
    packageEntryPointSources?: Record<string, string>;
}
/**
 * Default configuration values.
 */
export declare const defaultConfig: Required<IUnusedConfig>;
/**
 * Helper function for creating a strongly-typed configuration file.
 * Use this in your `unused.config.ts` file:
 *
 * @example
 * ```typescript
 * import { defineConfig } from "ts-unused";
 *
 * export default defineConfig({
 *   testFilePatterns: ["**\/*.test.ts", "**\/TestLogger.ts"],
 *   ignoreExports: ["moduleAugmentation"],
 * });
 * ```
 */
export declare function defineConfig(config: IUnusedConfig): IUnusedConfig;
/**
 * Merges user configuration with default values using deep merge.
 * Any options not specified in the user config will use the default values.
 * Nested objects are merged recursively, arrays are replaced entirely.
 *
 * @param userConfig - Partial configuration from user
 * @returns Complete configuration with all options
 */
export declare function mergeConfig(userConfig: IUnusedConfig): Required<IUnusedConfig>;
