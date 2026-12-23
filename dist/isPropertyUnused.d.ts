import type { Project } from "ts-morph";
import type { ClassifyUsageSourceFn, PropertyNode } from "./types.js";
export interface IPropertyUsageResult {
    /** Unused, or used only by code that does not keep it alive: tests, or stories for a property outside story files. */
    isUnusedOrTestOnly: boolean;
    onlyUsedInTests: boolean;
    onlyUsedInStories: boolean;
}
/**
 * Checks whether a property is used. Usage from files at least as close to production as the declaring file keeps the
 * property alive, directly or through related properties: stories keep story-file properties alive, not production
 * ones. Otherwise the closest-to-production remaining usage makes it story-only or test-only.
 */
export declare function isPropertyUnused(prop: PropertyNode, classifyUsageSource: ClassifyUsageSourceFn, project: Project): IPropertyUsageResult;
