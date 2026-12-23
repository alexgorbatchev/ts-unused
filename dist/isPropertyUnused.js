import { findStructurallyEquivalentProperties } from "./findStructurallyEquivalentProperties";
function countPropertyReferences(prop, isTestFile) {
    const references = prop.findReferences();
    let totalReferences = 0;
    let testReferences = 0;
    let nonTestReferences = 0;
    for (const refGroup of references) {
        const refs = refGroup.getReferences();
        for (const ref of refs) {
            const refSourceFile = ref.getSourceFile();
            totalReferences++;
            if (isTestFile(refSourceFile)) {
                testReferences++;
            }
            else {
                nonTestReferences++;
            }
        }
    }
    const result = {
        totalReferences,
        testReferences,
        nonTestReferences,
    };
    return result;
}
export function isPropertyUnused(prop, isTestFile, project) {
    const counts = countPropertyReferences(prop, isTestFile);
    // A property is unused if it only has 1 reference (the definition itself)
    // A property is test-only if it has references only from tests
    const onlyUsedInTests = counts.nonTestReferences === 1 && counts.testReferences > 0;
    if (counts.totalReferences > 1 && !onlyUsedInTests) {
        const result = { isUnusedOrTestOnly: false, onlyUsedInTests: false };
        return result; // Used in production code
    }
    // Check structurally equivalent properties
    const equivalentProps = findStructurallyEquivalentProperties(prop, project);
    for (const equivalentProp of equivalentProps) {
        const equivalentCounts = countPropertyReferences(equivalentProp, isTestFile);
        const equivalentOnlyUsedInTests = equivalentCounts.nonTestReferences === 1 && equivalentCounts.testReferences > 0;
        if (equivalentCounts.totalReferences > 1 && !equivalentOnlyUsedInTests) {
            const result = { isUnusedOrTestOnly: false, onlyUsedInTests: false };
            return result;
        }
    }
    const result = { isUnusedOrTestOnly: true, onlyUsedInTests };
    return result;
}
