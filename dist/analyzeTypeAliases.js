import { COMMENT_KIND, SEVERITY } from "./constants.js";
import path from "node:path";
import { Node } from "ts-morph";
import { extractTodoComment, extractIgnoreComment } from "./extractTodoComment.js";
import { isPropertyUnused } from "./isPropertyUnused.js";
import { matchesPattern } from "./patternMatcher.js";
export function analyzeTypeLiteralMember(member, typeName, sourceFile, tsConfigDir, classifyUsageSource, results, project, options = {}) {
    const { ignoreProperties = [] } = options;
    if (!Node.isPropertySignature(member)) {
        return;
    }
    const propertyName = member.getName();
    // Skip ignored properties
    if (ignoreProperties.length > 0 && matchesPattern(propertyName, ignoreProperties)) {
        return;
    }
    const usage = isPropertyUnused(member, classifyUsageSource, project);
    if (!usage.isUnusedOrTestOnly) {
        return;
    }
    const relativePath = path.relative(tsConfigDir, sourceFile.getFilePath());
    const ignoreComment = extractIgnoreComment(member);
    const todoComment = ignoreComment
        ? `[ts-unused-ignore] ${ignoreComment}`
        : extractTodoComment(member);
    // Determine severity: warning for TODO/ignore, info for test-only and story-only, error for completely unused
    let severity = SEVERITY.ERROR;
    if (todoComment) {
        severity = SEVERITY.WARNING;
    }
    else if (usage.onlyUsedInTests || usage.onlyUsedInStories) {
        severity = SEVERITY.INFO;
    }
    const startPos = member.getStart();
    const lineStartPos = member.getStartLinePos();
    const character = startPos - lineStartPos + 1;
    const endCharacter = character + propertyName.length;
    const result = {
        filePath: relativePath,
        typeName,
        propertyName,
        line: member.getStartLineNumber(),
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
export function analyzeTypeAlias(typeAlias, sourceFile, tsConfigDir, classifyUsageSource, results, project, options = {}) {
    const { ignoreTypes = [], publicApiDeclarations } = options;
    const typeName = typeAlias.getName();
    // Skip ignored types
    if (ignoreTypes.length > 0 && matchesPattern(typeName, ignoreTypes)) {
        return;
    }
    // In package mode, consumers read and write the properties of public API types
    if (publicApiDeclarations?.has(typeAlias)) {
        return;
    }
    const typeNode = typeAlias.getTypeNode();
    if (!typeNode) {
        return;
    }
    if (!Node.isTypeLiteral(typeNode)) {
        return;
    }
    for (const member of typeNode.getMembers()) {
        analyzeTypeLiteralMember(member, typeName, sourceFile, tsConfigDir, classifyUsageSource, results, project, options);
    }
}
export function analyzeTypeAliases(sourceFile, tsConfigDir, classifyUsageSource, results, project, options = {}) {
    const typeAliases = sourceFile.getTypeAliases();
    for (const typeAlias of typeAliases) {
        analyzeTypeAlias(typeAlias, sourceFile, tsConfigDir, classifyUsageSource, results, project, options);
    }
}
