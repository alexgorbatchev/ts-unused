import { USAGE_SOURCE } from "./constants.js";
import { findRelatedProperties } from "./findRelatedProperties.js";
import { getPropertyAccesses } from "./getPropertyAccesses.js";
import { getLowerUsageSource, isUsageSourceAtLeast } from "./usageSourceUtils.js";
function getReferenceSources(prop, classifyUsageSource, project) {
    const sources = new Set();
    for (const sourceFile of getPropertyAccesses(project).get(prop.compilerNode) ?? []) {
        sources.add(classifyUsageSource(sourceFile));
    }
    return sources;
}
/**
 * Checks whether a property is used. Usage from files at least as close to production as the declaring file keeps the
 * property alive, directly or through related properties: stories keep story-file properties alive, not production
 * ones. Otherwise the closest-to-production remaining usage makes it story-only or test-only.
 */
export function isPropertyUnused(prop, classifyUsageSource, project) {
    const declarationSource = classifyUsageSource(prop.getSourceFile());
    const used = { isUnusedOrTestOnly: false, onlyUsedInTests: false, onlyUsedInStories: false };
    // Declarations and redeclarations are excluded; only actual references count as usage.
    const usageSources = [...getReferenceSources(prop, classifyUsageSource, project)];
    if (usageSources.some((usageSource) => isUsageSourceAtLeast(usageSource, declarationSource))) {
        return used;
    }
    for (const related of findRelatedProperties(prop, project, classifyUsageSource)) {
        for (const referenceSource of getReferenceSources(related.property, classifyUsageSource, project)) {
            const usageSource = getLowerUsageSource(referenceSource, related.usageSource);
            if (isUsageSourceAtLeast(usageSource, declarationSource)) {
                return used;
            }
            usageSources.push(usageSource);
        }
    }
    return {
        isUnusedOrTestOnly: true,
        onlyUsedInTests: usageSources.length > 0 && usageSources.every((usageSource) => usageSource === USAGE_SOURCE.TEST),
        onlyUsedInStories: usageSources.includes(USAGE_SOURCE.STORY),
    };
}
