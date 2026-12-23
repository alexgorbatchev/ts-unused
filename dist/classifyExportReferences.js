import { isExportSpecifier, isImportClause, isImportSpecifier, } from "typescript/ast";
export function classifyExportReferences(references) {
    const usages = [];
    const specifiers = new Set();
    for (const node of references) {
        const parent = node.parent;
        if (isExportSpecifier(node))
            specifiers.add(node);
        else if (isExportSpecifier(parent) || isImportSpecifier(parent) || isImportClause(parent))
            specifiers.add(parent);
        else
            usages.push(node);
    }
    return { usages, specifiers: [...specifiers] };
}
