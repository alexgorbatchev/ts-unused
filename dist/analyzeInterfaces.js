import { COMMENT_KIND, SEVERITY } from "./constants.js";
import path from "node:path";
import { extractTodoComment, extractIgnoreComment } from "./extractTodoComment.js";
import { isPropertyUnused } from "./isPropertyUnused.js";
import { matchesPattern } from "./patternMatcher.js";
export function analyzeInterfaces(sourceFile, tsConfigDir, classifyUsageSource, results, project, options = {}) {
    const { ignoreProperties = [], ignoreTypes = [], publicApiDeclarations } = options;
    const interfaces = sourceFile.getInterfaces();
    for (const iface of interfaces) {
        const interfaceName = iface.getName();
        // Skip ignored types
        if (ignoreTypes.length > 0 && matchesPattern(interfaceName, ignoreTypes)) {
            continue;
        }
        // In package mode, consumers read and write the properties of public API types
        if (publicApiDeclarations?.has(iface)) {
            continue;
        }
        for (const prop of iface.getProperties()) {
            const propertyName = prop.getName();
            // Skip ignored properties
            if (ignoreProperties.length > 0 && matchesPattern(propertyName, ignoreProperties)) {
                continue;
            }
            const usage = isPropertyUnused(prop, classifyUsageSource, project);
            if (usage.isUnusedOrTestOnly) {
                const relativePath = path.relative(tsConfigDir, sourceFile.getFilePath());
                const ignoreComment = extractIgnoreComment(prop);
                const todoComment = ignoreComment
                    ? `[ts-unused-ignore] ${ignoreComment}`
                    : extractTodoComment(prop);
                // Determine severity: warning for TODO/ignore, info for test-only and story-only, error for completely unused
                let severity = SEVERITY.ERROR;
                if (todoComment) {
                    severity = SEVERITY.WARNING;
                }
                else if (usage.onlyUsedInTests || usage.onlyUsedInStories) {
                    severity = SEVERITY.INFO;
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
                    commentKind: ignoreComment ? COMMENT_KIND.IGNORE : todoComment ? COMMENT_KIND.TODO : undefined,
                    severity,
                    onlyUsedInTests: usage.onlyUsedInTests,
                    onlyUsedInStories: usage.onlyUsedInStories,
                };
                results.push(result);
            }
        }
    }
}
