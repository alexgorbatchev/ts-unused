import path from "node:path";
import { SyntaxKind } from "ts-morph";
import { analyzeFunctionReturnTypes } from "./analyzeFunctionReturnTypes";
import { hasNoCheck } from "./hasNoCheck";
import { matchesFilePattern } from "./patternMatcher";
export function findNeverReturnedTypes(project, tsConfigDir, isTestFile, onProgress, targetFilePath, options = {}) {
    const { ignoreFilePatterns = [] } = options;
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
        // Check if file matches ignore patterns
        if (ignoreFilePatterns.length > 0 && matchesFilePattern(filePath, ignoreFilePatterns)) {
            continue;
        }
        if (onProgress) {
            const relativePath = path.relative(tsConfigDir, filePath);
            onProgress(relativePath);
        }
        // Get all function declarations
        const functions = sourceFile.getDescendantsOfKind(SyntaxKind.FunctionDeclaration);
        for (const func of functions) {
            const funcResults = analyzeFunctionReturnTypes(func, sourceFile, tsConfigDir);
            results.push(...funcResults);
        }
    }
    return results;
}
