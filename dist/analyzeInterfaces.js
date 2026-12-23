import path from "node:path";
import { extractTodoComment } from "./extractTodoComment";
import { isPropertyUnused } from "./isPropertyUnused";
import { matchesPattern } from "./patternMatcher";
export function analyzeInterfaces(sourceFile, tsConfigDir, isTestFile, results, project, options = {}) {
    const { ignoreProperties = [], ignoreTypes = [] } = options;
    const interfaces = sourceFile.getInterfaces();
    for (const iface of interfaces) {
        const interfaceName = iface.getName();
        // Skip ignored types
        if (ignoreTypes.length > 0 && matchesPattern(interfaceName, ignoreTypes)) {
            continue;
        }
        for (const prop of iface.getProperties()) {
            const propertyName = prop.getName();
            // Skip ignored properties
            if (ignoreProperties.length > 0 && matchesPattern(propertyName, ignoreProperties)) {
                continue;
            }
            const usage = isPropertyUnused(prop, isTestFile, project);
            if (usage.isUnusedOrTestOnly) {
                const relativePath = path.relative(tsConfigDir, sourceFile.getFilePath());
                const todoComment = extractTodoComment(prop);
                // Determine severity: warning for TODO, info for test-only, error for completely unused
                let severity = "error";
                if (todoComment) {
                    severity = "warning";
                }
                else if (usage.onlyUsedInTests) {
                    severity = "info";
                }
                const startPos = prop.getStart();
                const lineStartPos = prop.getStartLinePos();
                const character = startPos - lineStartPos + 1;
                const endCharacter = character + propertyName.length;
                const result = {
                    filePath: relativePath,
                    typeName: interfaceName,
                    propertyName,
                    line: prop.getStartLineNumber(),
                    character,
                    endCharacter,
                    todoComment,
                    severity,
                    onlyUsedInTests: usage.onlyUsedInTests,
                };
                results.push(result);
            }
        }
    }
}
