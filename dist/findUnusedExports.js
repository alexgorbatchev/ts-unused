import path from "node:path";
import { checkExportUsage } from "./checkExportUsage";
import { hasNoCheck } from "./hasNoCheck";
import { matchesFilePattern } from "./patternMatcher";
export function findUnusedExports(project, tsConfigDir, isTestFile, onProgress, targetFilePath, options = {}) {
    const { ignoreFilePatterns = [], ...checkOptions } = options;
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
        const exports = sourceFile.getExportedDeclarations();
        for (const [exportName, declarations] of exports.entries()) {
            const unusedExport = checkExportUsage(exportName, declarations, sourceFile, tsConfigDir, isTestFile, checkOptions);
            if (unusedExport) {
                results.push(unusedExport);
            }
        }
    }
    return results;
}
