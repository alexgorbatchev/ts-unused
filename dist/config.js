import { RULE_NAME, RULE_SEVERITY, SEVERITY } from "./constants.js";
/**
 * Default configuration values.
 */
export const defaultConfig = {
    rules: {},
    testFilePatterns: ["**/*.test.ts", "**/*.test.tsx", "**/*.spec.ts", "**/*.spec.tsx", "**/__tests__/**"],
    storyFilePatterns: ["**/*.stories.ts", "**/*.stories.tsx", "**/*.stories.js", "**/*.stories.jsx", "**/*.stories.mjs"],
    ignoreFilePatterns: [],
    ignoreExports: [],
    ignoreProperties: [],
    ignoreTypes: [],
    ignoreModuleAugmentations: true,
    analyzeProperties: true,
    analyzeExports: true,
    analyzeNeverReturnedTypes: true,
    analyzeDuplicateTypes: true,
    detectUnusedFiles: true,
    packageMode: false,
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
 * Deep merges two objects, with source values taking precedence.
 * Arrays are replaced entirely, not concatenated.
 */
function deepMerge(target, source) {
    const result = { ...target };
    for (const key of Object.keys(source)) {
        const sourceValue = source[key];
        const targetValue = target[key];
        if (sourceValue === undefined) {
            continue;
        }
        if (sourceValue !== null &&
            typeof sourceValue === "object" &&
            !Array.isArray(sourceValue) &&
            targetValue !== null &&
            typeof targetValue === "object" &&
            !Array.isArray(targetValue)) {
            result[key] = deepMerge(targetValue, sourceValue);
        }
        else {
            result[key] = sourceValue;
        }
    }
    return result;
}
/**
 * Merges user configuration with default values using deep merge.
 * Any options not specified in the user config will use the default values.
 * Nested objects are merged recursively, arrays are replaced entirely.
 *
 * @param userConfig - Partial configuration from user
 * @returns Complete configuration with all options
 */
export function mergeConfig(userConfig) {
    const severities = Object.values(RULE_SEVERITY);
    const ruleNames = Object.values(RULE_NAME);
    for (const [rule, severity] of Object.entries(userConfig.rules ?? {})) {
        if (!ruleNames.includes(rule)) {
            throw new Error(`Unknown rule '${rule}'. Expected ${ruleNames.join(", ")}.`);
        }
        if (severity !== undefined && !severities.includes(severity)) {
            throw new Error(`Invalid severity for rule '${rule}': ${String(severity)}. Expected ${RULE_SEVERITY.OFF}, ${SEVERITY.INFO}, ${SEVERITY.WARNING}, or ${SEVERITY.ERROR}.`);
        }
    }
    return deepMerge(defaultConfig, userConfig);
}
