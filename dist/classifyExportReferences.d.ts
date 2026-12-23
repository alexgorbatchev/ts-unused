import { type ExportSpecifier, type ImportClause, type ImportSpecifier, Node, type ReferenceFindableNode } from "ts-morph";
/** An import specifier or default import clause that binds an imported declaration locally. */
type ImportBinding = ImportSpecifier | ImportClause;
/** An export or import specifier that names a declaration without using it. */
export type NamingSpecifier = ExportSpecifier | ImportBinding;
/** An exported declaration whose references the language service can find. */
export type ReferenceFindableDeclaration = ReferenceFindableNode & Node;
export interface IClassifiedExportReferences {
    /** References that count as usage, including the declaration itself. */
    usages: Node[];
    /** Unique export and import specifiers that name the declaration without using it. */
    specifiers: NamingSpecifier[];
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
export declare function classifyExportReferences(declaration: ReferenceFindableDeclaration): IClassifiedExportReferences;
export {};
