import type { ClassifyUsageSourceFn, IsTestFileFn, UsageSource } from "./types.js";
/**
 * Creates the classifier for where references come from. Test-file rules win over story-file rules; story patterns
 * match the path relative to the tsconfig directory, like `ignoreFilePatterns`.
 */
export declare function createClassifyUsageSource(isTestFile: IsTestFileFn, storyFilePatterns: string[], tsConfigDir: string): ClassifyUsageSourceFn;
/**
 * Whether usage from `source` keeps alive a declaration that lives in a `declarationSource` file. Production code
 * keeps everything alive, stories keep story and test code alive, and tests keep only test code alive.
 */
export declare function isUsageSourceAtLeast(source: UsageSource, declarationSource: UsageSource): boolean;
/** The source of usage that only reaches a declaration through both sources, such as a value flow inside a test. */
export declare function getLowerUsageSource(first: UsageSource, second: UsageSource): UsageSource;
