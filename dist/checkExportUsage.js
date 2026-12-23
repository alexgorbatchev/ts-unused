import path from "node:path";
import { Node } from "ts-morph";
import { matchesPattern } from "./patternMatcher";
function getExportKind(declaration) {
    if (Node.isFunctionDeclaration(declaration)) {
        return "function";
    }
    if (Node.isClassDeclaration(declaration)) {
        return "class";
    }
    if (Node.isInterfaceDeclaration(declaration)) {
        return "interface";
    }
    if (Node.isTypeAliasDeclaration(declaration)) {
        return "type";
    }
    if (Node.isEnumDeclaration(declaration)) {
        return "enum";
    }
    if (Node.isModuleDeclaration(declaration)) {
        return "namespace";
    }
    if (Node.isVariableDeclaration(declaration)) {
        const parent = declaration.getParent();
        if (Node.isVariableDeclarationList(parent)) {
            const declarationKind = parent.getDeclarationKind();
            if (declarationKind === "const") {
                return "const";
            }
        }
        return "variable";
    }
    return "export";
}
function getNameNode(declaration) {
    if (Node.isFunctionDeclaration(declaration) ||
        Node.isClassDeclaration(declaration) ||
        Node.isInterfaceDeclaration(declaration) ||
        Node.isTypeAliasDeclaration(declaration) ||
        Node.isEnumDeclaration(declaration) ||
        Node.isVariableDeclaration(declaration)) {
        return declaration.getNameNode();
    }
    return undefined;
}
/**
 * Checks if a declaration is a module augmentation (declare module "...").
 */
function isModuleAugmentation(declaration) {
    if (Node.isModuleDeclaration(declaration)) {
        // Module augmentations have a string literal as name (e.g., "library-name")
        const nameNode = declaration.getNameNode();
        if (Node.isStringLiteral(nameNode)) {
            return true;
        }
    }
    return false;
}
export function checkExportUsage(exportName, declarations, sourceFile, tsConfigDir, isTestFile, options = {}) {
    const { ignoreExports = [], ignoreModuleAugmentations = true } = options;
    const firstDeclaration = declarations[0];
    if (!firstDeclaration) {
        return null;
    }
    // Check if export should be ignored
    if (ignoreExports.length > 0 && matchesPattern(exportName, ignoreExports)) {
        return null;
    }
    // Check if this is a module augmentation that should be ignored
    if (ignoreModuleAugmentations && isModuleAugmentation(firstDeclaration)) {
        return null;
    }
    // Only report symbols defined in this file, not re-exports
    const declarationSourceFile = firstDeclaration.getSourceFile();
    if (declarationSourceFile.getFilePath() !== sourceFile.getFilePath()) {
        return null;
    }
    if (!Node.isReferenceFindable(firstDeclaration)) {
        return null;
    }
    const references = firstDeclaration.findReferences();
    // Count references by type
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
    // An export is unused if it only has 1 reference (the definition itself)
    const onlyUsedInTests = nonTestReferences === 1 && testReferences > 0;
    if (totalReferences > 1 && !onlyUsedInTests) {
        return null; // Used in production code
    }
    const kind = getExportKind(firstDeclaration);
    const relativePath = path.relative(tsConfigDir, sourceFile.getFilePath());
    // Determine severity: info for test-only, error for completely unused
    const severity = onlyUsedInTests ? "info" : "error";
    // Get the name node for accurate position highlighting
    const nameNode = getNameNode(firstDeclaration);
    const positionNode = nameNode || firstDeclaration;
    const startPos = positionNode.getStart();
    const lineStartPos = positionNode.getStartLinePos();
    const character = startPos - lineStartPos + 1;
    const endCharacter = character + exportName.length;
    const result = {
        filePath: relativePath,
        exportName,
        line: firstDeclaration.getStartLineNumber(),
        character,
        endCharacter,
        kind,
        severity,
        onlyUsedInTests,
    };
    return result;
}
