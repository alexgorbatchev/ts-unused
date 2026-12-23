import { Node, SyntaxKind, } from "ts-morph";
import { findReferenceNodes } from "./findReferenceNodes.js";
/**
 * Returns the export specifier a reference belongs to, covering `export { a }`, `export { a as b }`,
 * `export { a } from "./a"`, and `export type { A } from "./a"`.
 */
function getExportSpecifier(node) {
    return Node.isExportSpecifier(node) ? node : node.getParentIfKind(SyntaxKind.ExportSpecifier);
}
/**
 * Returns the import specifier or default import clause a reference belongs to, covering `import { a }`,
 * `import { a as b }`, `import { type A }`, `import type { A }`, and `import a`.
 */
function getImportBinding(node) {
    return node.getParentIfKind(SyntaxKind.ImportSpecifier) ?? node.getParentIfKind(SyntaxKind.ImportClause);
}
/**
 * Splits the references of an exported declaration into usages and naming specifiers.
 *
 * Export and import specifiers only name the declaration. Re-exports are not usage by themselves, matching
 * `export *`, which creates no reference at all, and an import is not usage by itself either: the language
 * service also reports every reference to the local binding it creates (calls, type positions, JSX, `typeof`,
 * decorators), and those are what count. An import that is never referenced, or only listed in `export { ... }`,
 * keeps nothing alive.
 */
export function classifyExportReferences(declaration) {
    const usages = [];
    const specifiers = new Set();
    for (const node of findReferenceNodes(declaration)) {
        const specifier = getExportSpecifier(node) ?? getImportBinding(node);
        if (specifier) {
            specifiers.add(specifier);
        }
        else {
            usages.push(node);
        }
    }
    return { usages, specifiers: [...specifiers] };
}
