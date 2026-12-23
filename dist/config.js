/**
 * Default configuration values.
 */
export const defaultConfig = {
    testFilePatterns: ["**/*.test.ts", "**/*.test.tsx", "**/*.spec.ts", "**/*.spec.tsx", "**/__tests__/**"],
    ignoreFilePatterns: [],
    ignoreExports: [],
    ignoreProperties: [],
    ignoreTypes: [],
    ignoreModuleAugmentations: true,
    analyzeProperties: true,
    analyzeExports: true,
    analyzeNeverReturnedTypes: true,
    detectUnusedFiles: true,
};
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
export function defineConfig(config) {
    return config;
}
/**
 * Merges user config with default config.
 */
export function mergeConfig(userConfig) {
    const result = {
        testFilePatterns: userConfig.testFilePatterns ?? defaultConfig.testFilePatterns,
        ignoreFilePatterns: userConfig.ignoreFilePatterns ?? defaultConfig.ignoreFilePatterns,
        ignoreExports: userConfig.ignoreExports ?? defaultConfig.ignoreExports,
        ignoreProperties: userConfig.ignoreProperties ?? defaultConfig.ignoreProperties,
        ignoreTypes: userConfig.ignoreTypes ?? defaultConfig.ignoreTypes,
        ignoreModuleAugmentations: userConfig.ignoreModuleAugmentations ?? defaultConfig.ignoreModuleAugmentations,
        analyzeProperties: userConfig.analyzeProperties ?? defaultConfig.analyzeProperties,
        analyzeExports: userConfig.analyzeExports ?? defaultConfig.analyzeExports,
        analyzeNeverReturnedTypes: userConfig.analyzeNeverReturnedTypes ?? defaultConfig.analyzeNeverReturnedTypes,
        detectUnusedFiles: userConfig.detectUnusedFiles ?? defaultConfig.detectUnusedFiles,
    };
    return result;
}
