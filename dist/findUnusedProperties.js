import path from "node:path";
import { analyzeInterfaces } from "./analyzeInterfaces";
import { analyzeTypeAliases } from "./analyzeTypeAliases";
import { hasNoCheck } from "./hasNoCheck";
import { matchesFilePattern } from "./patternMatcher";
export function findUnusedProperties(project, tsConfigDir, isTestFile, onProgress, targetFilePath, options = {}) {
    const { ignoreFilePatterns = [], ...analyzeOptions } = options;
    const results = [];
    for (const sourceFile of project.getSourceFiles()) {
        if (isTestFile(sourceFile)) {
            continue;
        }
        if (hasNoCheck(sourceFile)) {
            continue;
        }
        const filePath = sourceFile.getFilePath();
        if (targetFilePath && filePath !== targetFilePath) {
            continue;
        }
        // Check if file should be ignored based on patterns
        if (ignoreFilePatterns.length > 0 && matchesFilePattern(filePath, ignoreFilePatterns)) {
            continue;
        }
        if (onProgress) {
            const relativePath = path.relative(tsConfigDir, filePath);
            onProgress(relativePath);
        }
        analyzeInterfaces(sourceFile, tsConfigDir, isTestFile, results, project, analyzeOptions);
        analyzeTypeAliases(sourceFile, tsConfigDir, isTestFile, results, project, analyzeOptions);
    }
    return results;
}
