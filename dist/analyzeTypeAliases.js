import path from "node:path";
import { Node } from "ts-morph";
import { extractTodoComment } from "./extractTodoComment";
import { isPropertyUnused } from "./isPropertyUnused";
import { matchesPattern } from "./patternMatcher";
export function analyzeTypeLiteralMember(member, typeName, sourceFile, tsConfigDir, isTestFile, results, project, options = {}) {
    const { ignoreProperties = [] } = options;
    if (!Node.isPropertySignature(member)) {
        return;
    }
    const propertyName = member.getName();
    // Skip ignored properties
    if (ignoreProperties.length > 0 && matchesPattern(propertyName, ignoreProperties)) {
        return;
    }
    const usage = isPropertyUnused(member, isTestFile, project);
    if (!usage.isUnusedOrTestOnly) {
        return;
    }
    const relativePath = path.relative(tsConfigDir, sourceFile.getFilePath());
    const todoComment = extractTodoComment(member);
    // Determine severity: warning for TODO, info for test-only, error for completely unused
    let severity = "error";
    if (todoComment) {
        severity = "warning";
    }
    else if (usage.onlyUsedInTests) {
        severity = "info";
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
        severity,
        onlyUsedInTests: usage.onlyUsedInTests,
    };
    results.push(result);
}
export function analyzeTypeAlias(typeAlias, sourceFile, tsConfigDir, isTestFile, results, project, options = {}) {
    const { ignoreTypes = [] } = options;
    const typeName = typeAlias.getName();
    // Skip ignored types
    if (ignoreTypes.length > 0 && matchesPattern(typeName, ignoreTypes)) {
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
        analyzeTypeLiteralMember(member, typeName, sourceFile, tsConfigDir, isTestFile, results, project, options);
    }
}
export function analyzeTypeAliases(sourceFile, tsConfigDir, isTestFile, results, project, options = {}) {
    const typeAliases = sourceFile.getTypeAliases();
    for (const typeAlias of typeAliases) {
        analyzeTypeAlias(typeAlias, sourceFile, tsConfigDir, isTestFile, results, project, options);
    }
}
