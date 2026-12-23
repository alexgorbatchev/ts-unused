import { DUPLICATE_TYPES_SCOPE, RULE_NAME, RULE_SEVERITY, SEVERITY } from "./constants.js";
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
    duplicateTypesScope: DUPLICATE_TYPES_SCOPE.AUTO,
    detectUnusedFiles: true,
    packageMode: false,
    packageEntryPointSources: {},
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
    const { packageEntryPointSources: sources, ...options } = userConfig;
    if (sources !== undefined) {
        if (sources === null ||
            typeof sources !== "object" ||
            Array.isArray(sources) ||
            (Object.getPrototypeOf(sources) !== Object.prototype && Object.getPrototypeOf(sources) !== null)) {
            throw new Error("packageEntryPointSources must be a record of package targets to source paths.");
        }
        for (const [target, source] of Object.entries(sources)) {
            if (!target.trim() || typeof source !== "string" || !source.trim()) {
                throw new Error(`packageEntryPointSources mapping '${target}' must have a non-empty target and source path.`);
            }
        }
        if (Object.keys(sources).length > 0 && !userConfig.packageMode) {
            throw new Error("packageEntryPointSources requires packageMode: true.");
        }
    }
    const scopes = Object.values(DUPLICATE_TYPES_SCOPE);
    if (userConfig.duplicateTypesScope !== undefined && !scopes.includes(userConfig.duplicateTypesScope)) {
        throw new Error(`Invalid duplicateTypesScope: ${String(userConfig.duplicateTypesScope)}. Expected ${scopes.join(", ")}.`);
    }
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
    return { ...deepMerge(defaultConfig, options), packageEntryPointSources: { ...sources } };
}
